
import mongoose from "mongoose"

 const userSchema = new mongoose.Schema({
    Name:String,
    Email:String,
    Password:String,
    Price:Number,
    Description:String,
    
 })

 const userModel=mongoose.model("users",userSchema)

export default userModel