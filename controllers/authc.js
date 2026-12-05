const express = require("express");
const mongoose = require("mongoose");
const usermodel = require("../models/userm");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {generateToken} = require("../utils/generatetoken");
module.exports.createUser=async (req,res)=>{
try{
    let {fullname,email,password}=req.body;

    let user=await usermodel.findOne({email:email});
    if(user) return res.status(503).send("User already exists");

     bcrypt.genSalt(10,(err,salt)=>{
        bcrypt.hash(password,salt,async (err,hash)=>{
        if(err){return res.send(err.message)}
        else {
          let user=await usermodel.create({
    fullname,
    email,
    password:hash   
}) 
    let token = generateToken(user);
    res.cookie("token",token);
    res.send("successfully created user");
 }
 });
 });




}catch(err){
    res.send(err.message);
}
};
module.exports.loginUser=async (req,res)=>{
    try{
         let {email,password}=req.body;
         let user=await usermodel.findOne({email:email});
         if(!user) return res.status(503).send("User does not exist");
         bcrypt.compare(password,user.password,(err,result)=>{
             if(result){
                let token = generateToken(user);
                res.cookie("token",token);
                res.send("successfully logged in");
             }
             else{
                res.status(503).send("Invalid password");
             }
         });
    }catch(err){
        res.send(err.message);
    }
    



};
module.exports.logoutUser=async (req,res)=>{
        res.cookie("token","");
        res.send("successfully logged out");
        
    }