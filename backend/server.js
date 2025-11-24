import express from "express"
import connectdb from "./database/connect.js";
import cors from "cors"
import router from "./Routes/admin.js";
import dotenv from "dotenv"



const app=express()
dotenv.config()

connectdb

app.use(express.json());


app.use(cors({
  origin: 'http://localhost:5174',
  credentials: true 
}));


app.use("/admin",router)

app.listen(3000,()=>{
console.log(`server is running successfully`);

})