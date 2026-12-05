const mongoose = require("mongoose");
const productSchema = mongoose.Schema({
    name:String,
    description:String,
    price:Number,
    discount:{
        type:Number,
        default:0
    },
    image:String,
    bgColor:String,
    textColor:String,
    panelColor:String,
});
module.exports=mongoose.model("Product",productSchema);
      