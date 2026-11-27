const mongoose=require("mongoose");
const express=require("express");
const app=express();
const path=require("path");
const PORT=8080;
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
const Listing=require("./models/listing.js");
const methodOverride=require("method-override");
const engine=require("ejs-mate");

const listings=require("./routes/listings.js");
const reviews=require("./routes/review.js");

const session=require("express-session");
const flash= require("connect-flash");

const sessionOptions={
    secret:"mysupersecretcode",
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()*7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true,
    }
};

app.engine("ejs",engine);
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.use(express.json());

async function main(){
    await mongoose.connect(MONGO_URL);
}

main().then(()=>{
    console.log("Connection succesful");
}).catch((err)=>{
    console.log(err);
})

app.get("/",(req,res)=>{
    res.send("Starting working");
})

app.use(session(sessionOptions));
app.use(flash());

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    next();
})

app.use("/listings",listings);
app.use("/listings/:id/reviews",reviews);

app.all(/.*/,(req,res,next)=>{
    next(new ExpressError(404,"Page not found !"));
});

app.use((err,req,res,next)=>{
    let{statusCode=500, message="Something went wrong"}=err;
    res.render("listings/error.ejs",{message,statusCode});
});

app.listen(PORT,()=>{
    console.log(`App is listening at port ${PORT}`);
})
