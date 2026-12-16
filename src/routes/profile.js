const {userAuth}=require("../middlwares/auth");
const User=require('../models/user');
const express=require('express');
const profileRouter=express.Router();
const {validateEditField}=require('../utils/validation');
profileRouter.get("/profile/view",userAuth,async (req,res)=>{
    try{
        const user=req.user;
        res.send(user);
    }
    catch(err){
        res.status(400).send(err.message);
    }
})

profileRouter.patch("/profile/edit",userAuth,async (req,res)=>{
    try{
        if(!validateEditField(req)){
            throw new Error("Can not edit this field");
        }
        const loggedInUser=req.user;
        Object.keys(req.body).forEach(key=>{loggedInUser[key]=req.body[key]});
        await loggedInUser.save();
        res.json({message:'${loggedInUser.firstName} profile is updated successfully',
            data:loggedInUser
        });
    }
    catch(err){
        res.status(400).send(err.message);
    }
})

module.exports={
    profileRouter,
}