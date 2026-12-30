const express=require('express');
const app=express();
const {connectDB}=require('./config/database');
const cookieParser=require("cookie-parser");
const cors=require("cors");
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}));
app.use(express.json());
app.use(cookieParser());//middleware for getting the cookies from req

const { authRouter } = require('./routes/auth');
const { profileRouter } = require('./routes/profile');
const { requestRouter } = require('./routes/request');
const {userRouter}=require("./routes/user")
const {userAboutRouter}=require("./routes/userAbout");

app.use("/",authRouter)
app.use("/",profileRouter)
app.use("/",requestRouter)
app.use("/",userRouter)
app.use("/",userAboutRouter)

connectDB().then(()=>{
    console.log("Database connection established");
    app.listen(3000, () => {
        console.log("Server is listening on the port 3000");
    });
}).catch((err)=>{
    console.log("Database connection failed:", err.message);
});