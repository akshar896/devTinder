const express=require("express");
const userAboutRouter=express.Router();
const User=require('../models/user');
const {userAuth}=require("../middlwares/auth");
userAboutRouter.get("/about/:userId",userAuth,async (req,res)=>{
    try{
        const userId=req?.params?.userId;
        const requiredUser=await User.findById(userId);
        if(!requiredUser){
            return res.status(404).send("User not found");
        }
        const safeUser = requiredUser.toObject();
        delete safeUser.emailId;
        delete safeUser.password;
        delete safeUser._id;
        res.json(safeUser);
    }
    catch(err){
        res.status(404).send(err.message);
    }
})
module.exports={userAboutRouter};
