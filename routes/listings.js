const express= require("express");
const router=express.Router();
const Listing=require("../models/listing.js");
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {listingSchema}=require("../schema.js");
const {isLoggedIn,isOwner}=require("../middleware.js");

const validateListing=(req,res,next)=>{
     let {error}=listingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else{
        next();
    }
}

router.get("/",wrapAsync(async (req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings});
}))

router.get("/new",isLoggedIn,(req,res)=>{
    console.log(req.user);
    res.render("listings/new.ejs");
})

router.post("/",validateListing,isLoggedIn,wrapAsync(async(req,res)=>{
    let {title,description,image,price,location,country}=req.body;
    let newListing=new Listing(req.body.listing);
    newListing.owner=req.user._id;
    await newListing.save();
    req.flash("success","New Listing created !!");
    res.redirect("/listings");
}))

router.get("/:id",wrapAsync(async (req,res)=>{
    let {id} = req.params;
    let listing=await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
    if(!listing){
        req.flash("error","Listing you searched for does not exist");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
}))

router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(async (req,res)=>{
    let {id}=req.params;
    let listing= await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});
}))

router.patch("/:id",validateListing,isLoggedIn,isOwner,wrapAsync(async(req, res)=>{
    let{id}=req.params;
    // let {title,description,price,image,loaction, country, }=req.body.listing;
    let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing});
    req.flash("success","Updated Succesfully !!");
    res.redirect(`/listings/${id}`);
}))

router.delete("/:id",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
  let {id}=req.params;
  await Listing.findByIdAndDelete(id);
  console.log("Removed completely");
  req.flash("success","Deleted Succesfully !!");
  res.redirect("/listings");
}))

module.exports=router;