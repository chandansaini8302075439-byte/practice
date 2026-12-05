const express = require("express");
const router =express.Router();
const isloggedin = require("../middlewares/isloogedin");
router.get("/",(req,res)=>{
        let error = req.flash("Unauthorized");
        res.render("index",{error});
});
router.post("/shop",isloggedin,(req,res)=>{
    res.render("shop");
});
module.exports=router;