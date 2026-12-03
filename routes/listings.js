const express= require("express");
const router=express.Router();
const Listing=require("../models/listing.js");
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const {listingSchema}=require("../schema.js");
const {isLoggedIn,isOwner}=require("../middleware.js");
const listingControl=require("../controls/listing.js");

const validateListing=(req,res,next)=>{
     let {error}=listingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg);
    }else{
        next();
    }
}

router.get("/",wrapAsync(listingControl.showAll));

router.get("/new",isLoggedIn,listingControl.showNew);

router.post("/",validateListing,isLoggedIn,wrapAsync(listingControl.addNew));

router.get("/:id",wrapAsync(listingControl.showListing));

router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingControl.showEdit));

router.patch("/:id",validateListing,isLoggedIn,isOwner,wrapAsync(listingControl.editListing));

router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingControl.deleteListing));

module.exports=router;