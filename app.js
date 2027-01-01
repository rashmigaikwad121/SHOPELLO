const dns = require("dns");
dns.setServers(["8.8.8.8"]);

if(process.env.NODE_ENV !="production"){
    require("dotenv").config();
}

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Product=require("./models/product.js");
const passport=require("passport");
const LocalStrategy=require("passport-local").Strategy;
const session=require("express-session")
const MongoStore=require("connect-mongo").default;
const User=require("./models/user.js");
const Cart=require("./models/cart.js");
const Order=require("./models/order.js");
const Contact=require("./models/contact.js");
const dbUrl=process.env.ATLASDB_URL;
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const flash=require("connect-flash");
const Razorpay = require('razorpay');

const crypto = require("crypto");
const wrapAsync=require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");
const {productSchema,userSchema,loginSchema,contactSchema} = require("./schema.js");

const multer  = require('multer');
const {storage}=require("./cloudConfig.js");
const upload = multer({ storage });


const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

main()
.then(()=>{console.log("connected to DB");})
.catch((err)=>{console.log(err)});
async function main() {
    await mongoose.connect(dbUrl);
};

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

const store=MongoStore.create({
        mongoUrl:dbUrl,
        collectionName:"sessions",
        ttl:7*24*60*60
});
store.on("error", (err) => {
    console.log("ERROR IN MONGO SESSION STORE", err);
});

app.use(session({
    store,
    secret: process.env.SECRET_SESSION,
    resave: false,
    saveUninitialized: false,
    cookie:{
        expires: new Date(Date.now() + 7*24*60*60*1000),
        maxAge:7*24*60*60*1000,
        httpOnly:true
    }
}));
app.use(passport.initialize());
app.use(passport.session());
app.use(flash());


app.use((req,res,next)=>{
    res.locals.currUser=req.user;
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//Authentication
const isLoggedIn=(req,res,next)=>{
    if(!req.isAuthenticated()){
        return res.redirect("/login")
    }
    next();
};
//Authorization
const isOwner=(req,res,next)=>{
    if(req.user.role!=="owner"){
        return res.status(403).send("You don't have permission to do this.")
    }
    next();
};
const isCustomer = (req, res, next) => {
    if(req.user.role !== "customer") {
        req.flash("error", "Access denied!");
        return res.redirect("/products");
    }
    next();
};

app.get("/",(req,res)=>{
    console.log("Hi iam root");
    res.send("iam root page");
});

const validateProduct=(req,res,next)=>{
    let {error}=productSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errMsg);
    }
    else{
        next();
    }
};
const validateUser=(req,res,next)=>{
    let {error}=userSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errMsg);
    }
    else{
        next();
    }
};
const validateLogin=(req,res,next)=>{
    let {error}=loginSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errMsg);
    }
    else{
        next();
    }
};
const validateContact=(req,res,next)=>{
    let {error}=contactSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errMsg);
    }
    else{
        next();
    }
};


//PRODUCT COLLECTION 

//Index Route
app.get("/products",wrapAsync(async(req,res)=>{
    let { category,search } = req.query;

    let filter={};

    if(category){
        filter.category=category;
    }
    if(search){
        filter.title={$regex:search,$options:"i"};
    }
    const allProducts =  await Product.find(filter);

    res.render("products/index.ejs",{allProducts});
}));
//New Route
app.get("/products/new",isLoggedIn,isOwner,(req,res)=>{
    res.render("products/new.ejs")
});
//Show Route
app.get("/products/:id",wrapAsync(async(req,res)=>{
    let {id}=req.params;
    const product=await Product.findById(id);
    if(!product){
        req.flash("error", "Product you requested for doesn't exist!");
        res.redirect("/products");
    }
    res.render("products/show.ejs",{product});
}));
//Create Route
app.post("/products",isLoggedIn,isOwner,upload.single('product[image]'),validateProduct,wrapAsync(async(req,res,next)=>{
    let url=req.file.path;
    let filename=req.file.filename;
    const newProduct=new Product(req.body.product);
    newProduct.image={url,filename};
    await newProduct.save();
    req.flash("success", "Product added successfully!");
    res.redirect("/products");
}));
//Edit Route
app.get("/products/:id/edit",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let {id}=req.params;
    const product=await Product.findById(id);
    if(!product){
        req.flash("error", "Product you requested for doesn't exist!");
        res.redirect("/products");
    }
    let originalImgUrl= product.image.url;
    originalImgUrl=originalImgUrl.replace("/upload","/upload/w_250")
    res.render("products/edit.ejs",{product,originalImgUrl});
}));
//Update Route
app.put("/products/:id",isLoggedIn,isOwner,upload.single('product[image]'),validateProduct,wrapAsync(async(req,res)=>{
    let {id}=req.params;
    let product=await Product.findByIdAndUpdate(id,{...req.body.product}, {runValidators: true});

    if(typeof req.file !== "undefined"){
        let url=req.file.path;
        let filename=req.file.filename;
        product.image={url,filename};
        await product.save();
    }
    req.flash("success", "Product updated successfully!");
    res.redirect(`/products/${id}`);
}));
//Delete Route
app.delete("/products/:id",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let {id}=req.params;
    await Product.findByIdAndDelete(id);
    req.flash("success", "Product deleted!");
    res.redirect("/products");
}));


//USER COLLECTION

//signup
app.get("/signup",(req,res)=>{
    res.render("users/signup.ejs");
});
app.post("/signup",validateUser,wrapAsync(async(req,res)=>{
    let {username,email,password}=req.body.user;
    const newUser=new User({email,username});
    await User.register(newUser,password);
    req.flash("success", "Account created successfully! Please log in.");
    res.redirect("/products");
}));

//login
app.get("/login",(req,res)=>{
    res.render("users/login.ejs");
});
app.post("/login",validateLogin,passport.authenticate("local",{failureRedirect:"/login",failureMessage: true}),(req,res)=>{
    req.flash("success", "Welcome back! Login successful.");
    res.redirect("/products");
});

//logout
app.get("/logout",(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err)
        }
        req.flash("success", "You have logged out successfully!");
        res.redirect("/products");
    });
});

//CART COLLECTION

//Get Cart
app.get("/cart",isLoggedIn,wrapAsync(async(req,res)=>{
    let cart=await Cart.findOne({user:req.user._id}).populate("products.product");
    if (cart) {
        cart.products = cart.products.filter((item) => item.product);
        await cart.save();
    };
    res.render("carts/index.ejs",{cart});
}));

//Add Cart
app.post("/cart/:productId",isLoggedIn,wrapAsync(async(req,res)=>{
    let userId=req.user._id;
    let {productId}=req.params;
    let cart=await Cart.findOne({user:userId});
    if(!cart){
        cart = new Cart({
            user:userId,
            products:[]
        });
    }
    let existingProduct=cart.products.find((item)=>item.product.toString()===productId);
    if(existingProduct){
        existingProduct.quantity+=1;
    }
    else{
        cart.products.push({
            product:productId,
            quantity:1
        })
    }
    await cart.save();
    res.json({
    success: true,
    message: "Product added to cart"
});
}));

//Update Quantity(increase)
app.post("/cart/:productId/increase",isLoggedIn,wrapAsync(async(req,res)=>{
    let {productId}=req.params;
    let userId=req.user._id;

    let cart=await Cart.findOne({user:userId});
        if(!cart){
           throw new ExpressError(404,"cart not found")
        }

    let existingProduct=cart.products.find((item)=>item.product.toString()=== productId);  
            if(!existingProduct){
                throw new ExpressError(404,"Product not found in cart")
            }
           existingProduct.quantity++ ;
    await cart.save();
  
    res.json({
        success:true,
        message:"Quantity increased",
        quantity:existingProduct.quantity
    });
}));
//Update Quantity(decrease)
app.post("/cart/:productId/decrease",isLoggedIn,wrapAsync(async(req,res)=>{
    let {productId}=req.params;
    let userId=req.user._id;
    let cart=await Cart.findOne({user:userId});
    if(!cart){
           throw new ExpressError(404,"cart not found")
        }

    let existingProduct=cart.products.find((item)=>item.product.toString()=== productId);

        if(!existingProduct){
            throw new ExpressError(404,"Product not found in cart");
        }
        if(existingProduct.quantity > 1){
           existingProduct.quantity-- ;
        }
    await cart.save();

     res.json({
        success:true,
        message:"Quantity decreased",
        quantity:existingProduct.quantity
    });
}));


//Remove Cart
app.delete("/cart/:productId",isLoggedIn,wrapAsync(async(req,res)=>{
    let productId=req.params.productId;
    let findCart=await Cart.findOne({user:req.user._id})
    if(!findCart){
        throw new ExpressError(404,"Cart not found");
    }
    findCart.products=findCart.products.filter((item)=>item.product.toString()!==productId)
    await findCart.save();
    req.flash("success", "Product removed from cart successfully!");
    res.redirect("/products");
}));


//ORDER COLLECTION

//checkout
app.post("/checkout",isLoggedIn,wrapAsync(async(req,res)=>{
    let userId=req.user._id;
    let cart=await Cart.findOne({user:userId}).populate("products.product");
    if(!cart || cart.products.length===0){
        req.flash("error", "Your cart is empty!");
        return res.redirect("/cart");
    };
    if (cart.products.some((item) => !item.product)) {
        req.flash("error", "Some products are no longer available. Please update your cart.");
        return res.redirect("/cart");
    };
    const key_id = process.env.RAZORPAY_KEY_ID;

    let grandTotal = cart.products.reduce((total, item)=>{
                    let subTotal= total+(item.product.price * item.quantity);
                          return subTotal;
                    },0);

    let razorpayOrder=await instance.orders.create({
            amount: grandTotal * 100,
            currency: "INR",
            receipt: "receipt_" + Date.now()
        }); 

    let order=new Order({
            user:userId,
            products:cart.products.map((item)=>{
                return  {
                   product: item.product._id,
                   quantity:item.quantity,
                   price:item.product.price,
                   title: item.product.title,
                   image: item.product.image.url
                } 
            }),
            totalAmount:grandTotal,
            status: "Pending",
            paymentStatus:"Pending",
            paymentMethod:"Razorpay"        
    });

        order.razorpayOrderId=razorpayOrder.id;

        await order.save();

    res.redirect(`/checkout/${order._id}`);
}));
//Payment
//GET ROUTE
app.get("/checkout/:orderId",isLoggedIn,wrapAsync(async(req,res)=>{
    let {orderId}=req.params;
    let order=await Order.findOne({
        _id: orderId,
        user: req.user._id
    });
    if(!order){
       return res.status(404).send("Order not found");
    }  
    if(order.paymentStatus == "Paid"){
        req.flash("error", "This order has already been paid.");
        return res.redirect("/orders");
    }
    if(order.status === "Cancelled"){
        req.flash("error", "This order has been cancelled. Payment is not allowed.");
        return res.redirect("/orders");
    }
    let razorpayOrderId=order.razorpayOrderId;
    if (!razorpayOrderId) {
        let razorpayOrder = await instance.orders.create({
        amount: order.totalAmount * 100,
        currency: "INR",
        receipt: "receipt_" + Date.now()
    });

    order.razorpayOrderId = razorpayOrder.id;
    await order.save();

    razorpayOrderId = razorpayOrder.id;
    }
    const key_id = process.env.RAZORPAY_KEY_ID;
    let razorpayOrder=await instance.orders.fetch(razorpayOrderId); 
    res.render("payments/checkout.ejs",{order,razorpayOrder,key:key_id});   
}));

//payment verification
app.post("/verify-payment",isLoggedIn,wrapAsync(async(req,res)=>{
    let {razorpay_payment_id,razorpay_order_id,razorpay_signature}=req.body;
    let order=await Order.findOne({
            razorpayOrderId:razorpay_order_id,
            user:req.user._id
        });
    // Prevent duplicate payment processing
    if (!order) {
        return res.status(404).send("Order not found");
    }
    if(order.paymentStatus == "Paid"){
        return res.status(400).send("Payment already completed");
    }

    // Generate signature using the order ID stored in MongoDB
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

    // Compare signatures safely
    const isAuthentic =typeof razorpay_signature === "string" &&
    expectedSignature.length === razorpay_signature.length && crypto.timingSafeEqual(
                Buffer.from(expectedSignature),
                Buffer.from(razorpay_signature)
    );

    if (!isAuthentic) {
        return res.status(400).send("Invalid payment signature");
    }
    
    order.paymentStatus = "Paid";
    order.razorpayPaymentId = razorpay_payment_id;

    await order.save();
    let cart=await Cart.findOne({user:req.user._id});
    if(cart){
        cart.products=[];
        await cart.save();
    }
    req.flash("success", "Payment successful! Your order has been placed.");

    res.json({
        success: true,
        redirectUrl: `/orders/${order._id}`
    });

}));

//orders
app.get("/orders",isLoggedIn,isCustomer,wrapAsync(async(req,res)=>{
    let userId=req.user._id;
    let orders= await Order.find({user:userId});
    res.render("orders/index.ejs",{orders});
}));

//order=> index.ejs
app.get("/orders/:orderId",isLoggedIn,isCustomer,wrapAsync(async(req,res)=>{
    let {orderId}=req.params;
    let userId=req.user._id;
    let orderExist=await Order.findOne({user:userId , _id:orderId});
    if(!orderExist){
        return res.status(404).send("Order not found");
    }
    res.render("orders/show.ejs",{orderExist});
}));

//order=> show.ejs
app.patch("/orders/:orderExistId/cancel",isLoggedIn,isCustomer,wrapAsync(async(req,res)=>{
    let {orderExistId}=req.params;
    let userId=req.user._id;
    let orderExist=await Order.findOne({user:userId, _id:orderExistId});
    if(!orderExist){
        return res.status(404).send("order not found")
    }
    if(orderExist.status === "Pending" && orderExist.paymentStatus === "Pending"){
        orderExist.status = "Cancelled";
        await orderExist.save();
        req.flash("success", "Your order has been cancelled successfully!");
    } else {
        req.flash("error", "This order cannot be cancelled!");
    }

    res.redirect(303, "/orders");
}));

//owner=customer order management details show owner.ejs
app.get("/owner/orders", isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let CustomerOrderExist=await Order.find({}).populate("user","username");
    res.render("orders/owner.ejs",{CustomerOrderExist});
}));

app.patch("/owner/orders/:orderId/status",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let {orderId}=req.params;
    let {status}=req.body;
    let allowedStatus=["Pending","Shipped","Delivered"];
    if(!allowedStatus.includes(status)){
        return res.status(400).send("Invalid order status");
    }
    let CustomerOrderExist=await Order.findById(orderId);
    if(!CustomerOrderExist){
        return res.status(404).send("order not found");
    }
    if(CustomerOrderExist.status !== "Cancelled" && CustomerOrderExist.status !== "Delivered"){
        CustomerOrderExist.status=status      
    }
    await CustomerOrderExist.save();
    req.flash("success", `Order status updated to ${status} successfully!`);
    res.redirect("/owner/orders");   
}));

//ABOUT PAGE
app.get("/about",(req,res)=>{
    res.render("about.ejs");
})
app.get("/customer-care",(req,res)=>{
    res.render("customer-care.ejs");
})

//CONTACT US
app.post("/contact",validateContact,wrapAsync(async(req,res)=>{
    let {name,email,subject,message}=req.body.contact;

    let newContact=new Contact({
        name,
        email,
        subject,
        message
    });
    await newContact.save();
    req.flash("success", "Your message has been submitted successfully!");
    res.redirect("/customer-care");
}));

app.all("/*splat",(req,res,next)=>{
    next( new ExpressError(404,"Page Not Found"));
});

//custom error handling
app.use((err,req,res,next)=>{
    if (res.headersSent) {
        return next(err);
    }
    let {status=500,message="something went wrong!"}=err;
    res.status(status).render("error.ejs",{message});
    // res.status(status).send(message);
})

app.listen(8080,()=>{
    console.log("app is listening to port 8080")
});