const mongoose=require('mongoose');
const validator=require('validator');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt');
const {Schema}=mongoose;
const userSchema=new Schema({
    firstName:{
        type:String,
        required:true,
        minLength:3,
    },
    lastName:{
        type:String,
    },
    emailId:{
        type:String,
        trim:true,
        required:true,
        validate(value){
            const isEmail=validator.isEmail(value);
            if(!isEmail){
                throw new Error(":Email id invalid");
            }
        },   
    },
    password:{
        type:String,
        required:true,
        validate(value){
            const isPassword=validator.isStrongPassword(value);
            if(!isPassword){
                throw new Error(":Give some strong password");
            }
        },
    },
    age:{
        type:Number,
        min:18,
        validate(value){
            if(value>100){
                throw new Error("Please rest, dont use devTinder");
            }
        }
    },
    about:{
        type:String,
        default:"Heyy I am a JavaScript developer",
    },
    gender:{
        type:String,
        validate(value){
            const arr=["Male","Female","male","female","Others","others"];
            if(!(arr.includes(value))){
                throw new Error("Gender type not supported");
            }
        }
    },
    skills:{
        type:Array,
    },
    city:{
        type:String,
        maxLength:20,
    },
    photoURL:{
        type:String,
        validate(value){
            const isUrl=validator.isURL(value);
            if(!isUrl){
                throw new Error(":invalid url");
            }
        }
    }
},{
    timestamps:true,
});

userSchema.methods.getJwt=async function(){
    const user=this;
    const token=await jwt.sign({_id:user._id},"DEV@Tinder$790");
    return token;
}

userSchema.methods.validatePassword=async function(inputPassword){
    const user=this;
    const isPasswordValid=await bcrypt.compare(inputPassword,user.password);
    return isPasswordValid;
}

userSchema.pre("save",async function(){
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
})
// after adding timestamps it saves user create time and update time
const userModel=mongoose.model("User",userSchema);
module.exports=userModel;