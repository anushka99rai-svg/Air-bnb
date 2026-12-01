const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const User=require("../models/user.js");
const passport=require("passport");
const {saveUrl}=require("../middleware.js");

router.get("/signup",(req,res)=>{
    res.render("./users/signup.ejs");
})

router.post("/signup",wrapAsync(async (req,res,next)=>{
    try{
    let {username , email, password}=req.body;
    let user=new User({
        email:email,
        username:username
    });
    let newUser= await User.register(user,password); 
    console.log(newUser);
    req.login(newUser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Welcome to wanderlust !");
        res.redirect("/listings");
    })
    }catch(err){
        req.flash("error",err.message);
        res.redirect("/signup");
    }
}))

router.get("/login",async(req,res)=>{
    res.render("./users/login.ejs");
})

router.post("/login",saveUrl,passport.authenticate("local",{failureRedirect: '/login' , failureFlash:true}),(req,res)=>{
     req.flash("success","Logged in successfully");
     let redirectUrl=res.locals.redirectUrl || "/listings";
     res.redirect(redirectUrl);
})

router.get("/logout",(req,res)=>{
    req.logout((err)=>{
        if(err){
          return next(err);
        }
    req.flash("success","logged out successfully");
    res.redirect("/listings");
    })
})

module.exports=router;