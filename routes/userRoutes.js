const express = require("express");
const router =express.Router();
const usermodel = require("../models/userm");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {generateToken} = require("../utils/generatetoken");
const {createUser,loginUser,logoutUser} = require("../controllers/authc");


router.get("/",(req,res)=>{
    res.send("Welcome to the user route");
});
router.post("/create",createUser);
router.post("/login",loginUser);    
router.get("/logout",logoutUser);



module.exports=router;