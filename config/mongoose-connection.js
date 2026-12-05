const mongoose = require("mongoose");
const config =require("config")
const dbgr =require("debug")("development:mongoose")
mongoose.connect(`${config.get("MONGOODB_URI")}/scatch`)
.then(()=>{
    dbgr("Database connected successfully");
})
.catch((err)=>{
    dbgr("Database connection failed",err);
});
module.exports=mongoose.connection;