import express from "express"
import { add, addprod, all, aprodall, deleted, edit, login, prodall, proddelete, prodedit, userlogin } from "../controller/admincontroller.js"

const router=express.Router()

router.post("/login",login)
router.post("/add",add)
router.post("/all",all) 
router.post("/aprodall",aprodall) 
router.post("/edit",edit) 
router.post("/deleted",deleted) 
router.post("/userlogin",userlogin) 
router.post("/addprod",addprod) 
router.post("/prodedit",prodedit) 
router.post("/prodall",prodall) 
router.post("/proddelete",proddelete) 


export default router