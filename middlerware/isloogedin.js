const jwt = require("jsonwebtoken");
const userModel = require("../models/userm");
module.exports=async (req,res,next)=>{
    try{
        if(!req.cookies.token) {req.flash("Unauthorized");
        return res.redirect("/");}
        let decoded = jwt.verify(req.cookies.token,process.env.JWT_KEY);
        let user = await userModel.findOne(decoded.email).select("-password");
        if(!user) return res.status(401).send("Unauthorized");
        req.user = user;
        next();
    }catch(err){
       req.flash("Unauthorized");
       return res.redirect("/");
    }
};