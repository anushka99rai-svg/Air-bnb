const express=require("express");
const router=express.Router({mergeParams:true});
const Listing=require("../models/listing.js");
const wrapAsync=require("../utils/wrapAsync.js");
const ExpressError=require("../utils/ExpressError.js");
const Review=require("../models/review.js");
const {isLoggedIn, validateReview,isreviewAuthor}=require("../middleware.js");
const reviewControl=require("../controls/review.js");

router.post("/",isLoggedIn,validateReview,wrapAsync(reviewControl.addReview));

router.delete("/:reviewId",isLoggedIn,isreviewAuthor,reviewControl.deleteReview);

module.exports=router;