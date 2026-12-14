const jwt=require('jsonwebtoken');
const User=require('../models/user');
const userAuth =async (req,res,next)=>{
    try{
        const {token}=req.cookies;
        if(!token){
            return res.status(401).send("Please login first");
        }
        const decodedMessage=jwt.verify(token,"DEV@Tinder$790")
        const {_id}=decodedMessage;
        const user=await User.findById(_id);
        req.user=user;
        next();
    }
    catch(err){
        res.status(400).send("Error:"+err.message);
    }
}
module.exports={
    userAuth
}