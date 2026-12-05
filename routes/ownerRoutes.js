const express = require("express");
const router =express.Router();
const ownermodel = require("../models/ownerm");



router.get("/",async (req,res)=>{
    res.send("Welcome to the owner route");
})
//13:37 part 4
router.post("/create",async(req,res)=>{
    
    let owner = await ownermodel.find();
   if(owner.length>0){
    return res.status(503).send("Owner already exists");
   }
 
   let {fullname,email,password}=req.body;
   let newowner =await ownermodel.create({
    fullname,
    email,
    password,
   })
   res.status(201).send(newowner);
});

module.exports=router;