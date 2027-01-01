const mongoose = require('mongoose');
const Schema=mongoose.Schema;

const productSchema=new Schema({
    title:String,
    description:String,
    price:Number,
    category: {
        type: String,
        required: true
    },
    image:{
        filename:String,
        url:String
    }
});

const Product=mongoose.model("Product",productSchema);
module.exports=Product;