import mongoose from "mongoose"

 const productSchema = new mongoose.Schema({
    Name:String,
    Price:Number,
    Description:String,
    Image:String,
    category:String
    
 })

 const productModel=mongoose.model("product",productSchema)

export default productModel