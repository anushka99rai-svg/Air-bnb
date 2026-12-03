const Listing=require("../models/listing.js");

module.exports.showAll=async (req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings});
};

module.exports.showNew=(req,res)=>{
    console.log(req.user);
    res.render("listings/new.ejs");
};

module.exports.addNew=async(req,res)=>{
    let {title,description,image,price,location,country}=req.body;
    let newListing=new Listing(req.body.listing);
    newListing.owner=req.user._id;
    await newListing.save();
    req.flash("success","New Listing created !!");
    res.redirect("/listings");
};

module.exports.showListing=async (req,res)=>{
    let {id} = req.params;
    let listing=await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
    if(!listing){
        req.flash("error","Listing you searched for does not exist");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
};

module.exports.showEdit=async (req,res)=>{
    let {id}=req.params;
    let listing= await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});
};

module.exports.editListing=async(req, res)=>{
    let{id}=req.params;
    // let {title,description,price,image,loaction, country, }=req.body.listing;
    let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing});
    req.flash("success","Updated Succesfully !!");
    res.redirect(`/listings/${id}`);
};

module.exports.deleteListing=async(req,res)=>{
  let {id}=req.params;
  await Listing.findByIdAndDelete(id);
  console.log("Removed completely");
  req.flash("success","Deleted Succesfully !!");
  res.redirect("/listings");
};