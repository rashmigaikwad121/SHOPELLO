const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const orderSchema=new Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    products:[{
        product:{
            type:Schema.Types.ObjectId,
            ref:"Product"
        },
        quantity:{
            type:Number,
            default:1
        },
        price:{
            type:Number,
        },
        title: {
            type: String
        },
        image: {
            type: String
        },
    }],
    totalAmount:{
            type:Number,
    },
    status:{
            type:String,
            default:"Pending"
    },
    paymentStatus:{
        type:String,
        enum:["Pending","Paid","Failed"],
        default:"Pending"
    },
    paymentMethod: {
        type: String
    },
    razorpayOrderId:{
        type:String
    },
    razorpayPaymentId:{
        type:String
    },
    createdAt:{
            type:Date,
            default:Date.now
    }
})

const Order=mongoose.model("Order", orderSchema);
module.exports=Order;