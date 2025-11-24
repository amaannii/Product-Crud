import productModel from "../models/product.js"
import userModel from "../models/users.js"

const aemail = "admin@gmail.com"
const apassword = "admin123"


const login = (req, res) => {
  const { email, password } = req.body
  if (email === aemail && password === apassword) {
    res.json({ success: true })
  } else {
    res.json({ success: false })
  }
}


const userlogin = async (req, res) => {
  const { Email,Password} = req.body
  const users=await userModel.findOne({Email:Email,Password:Password})
  console.log(users);
  
  if (users) {
    res.json({ success: true })
  } else {
    res.json({ success: false })
  }
}

const add = (req, res) => {
  console.log(req.body);

  const { Name, Email,Password,Price,Description,Image } = req.body

  const users = new userModel({
    Name: Name,
    Email: Email,
    Password:Password,
    Price:Price,
    Description:Description,
    Image:Image
  })
  users.save().then(() => {
    res.json({ success: true })

  }).catch((err) => {
    console.log(err);

  })
}
const addprod = (req, res) => {
  console.log(req.body);

  const { Name,Price,Description,Image,category } = req.body

  const users = new productModel({
    Name: Name,
    Price:Price,
    Description:Description,
    Image:Image,
    category:category
  })
  users.save().then(() => {
    res.json({ success: true })

  }).catch((err) => {
    console.log(err);

  })
}


const edit = (req, res) => {
  const { ename, eemail, sEmail ,epassword} = req.body
  userModel.updateOne({Email:sEmail},{$set:{Name:ename,Email:eemail,Password:epassword}})
  .then(()=>{
    res.json({success:true})
  }).catch((err)=>{
    console.log(err);
    
  })
}
const prodedit = (req, res) => {
  const { ename, sName,eprice,edescription,eimage} = req.body

  productModel.updateOne({Name:sName},{$set:{Name:ename,Price:eprice,Description:edescription,Image:eimage}})
  .then(()=>{
    res.json({success:true})
  }).catch((err)=>{
    console.log(err);
    
  })
}
const deleted = (req, res) => {
  const {Email } = req.body
  userModel.deleteOne({Email:Email})
  .then(()=>{
    res.json({success:true})
  }).catch((err)=>{
    console.log(err);
    
  })
}

const proddelete = (req, res) => {
  const {Name } = req.body
  console.log(Name);
  
  productModel.deleteOne({Name:Name})  
  .then(()=>{
    res.json({success:true})
  }).catch((err)=>{ 
    console.log(err);
    
  })
}



const all = async (req, res) => {
  const users = await userModel.find({})
  res.json({ users: users })
}
const prodall = async (req, res) => {
  const{cat}=req.body
  let users=[]
  if(cat=="all"){
    users = await productModel.find({})
  }else if(cat=="women"){
        users = await productModel.find({category:"women"})
  }
  else if(cat=="men"){
        users = await productModel.find({category:"men"})
  }
  else if(cat=="college"){
        users = await productModel.find({category:"college"})
  }

  res.json({ users: users })
}
const aprodall = async (req, res) => {

  const  users = await productModel.find({})


  res.json({ users: users })
}

export {
  login,
  add,
  all,
  edit,
  deleted,
  userlogin,
  addprod,
  prodedit,
  prodall,
  aprodall,
  proddelete
}