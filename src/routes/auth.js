const express=require('express');
const authRouter=express.Router();
const {validateSignUpData}=require('../utils/validation');
const bcrypt=require('bcrypt');
const cookieParser=require("cookie-parser");
const jwt = require('jsonwebtoken');
const User=require('../models/user');
const {userAuth}=require("../middlwares/auth");

authRouter.post("/signup",async (req,res)=>{
    try{
        validateSignUpData(req);
        const {firstName,lastName,emailId,password}=req.body;
        const existingUser=await User.findOne({emailId});
        if(!existingUser){
            const user=new User({firstName,lastName,emailId,password});
            await user.save();
            const token=await user.getJwt();
            res.cookie("token",token,{ httpOnly: true });
            res.json({message:"User saved successfully",
                data:user
            });
        }
        else{
            throw new Error("User exists");
        }
    }
    catch(err){
        res.status(400).send("Error:"+err.message);
    }
})

authRouter.post("/login",async (req,res)=>{
    try{
        const {emailId,password}=req.body;
        const user=await User.findOne({emailId});
        if(!user){
            throw new Error("Email id doesn't exists");
        }
        const isPasswordValid=await user.validatePassword(password);
        if(isPasswordValid){
            const token=await user.getJwt();
            const cookie=res.cookie("token",token);
            res.send(user);
        }
        else{
            throw new Error("Invalid password");
        }
    }
    catch(err){
        res.status(400).send("Error:"+err.message);
    }
})

authRouter.post("/logout", async (req,res)=>{
    res.clearCookie("token").send("logged out successfully");
})

module.exports={
    authRouter
}