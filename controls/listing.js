const Listing=require("../models/listing.js");
const mbxGeoCoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeoCoding({ accessToken: mapToken });

module.exports.showAll=async (req,res)=>{
    const { category } = req.query;
    const validCategories = Listing.schema.path("category").enumValues;

    const filter = {};
    let selectedCategory = "";

    if (category && validCategories.includes(category)) {
        filter.category = category;
        selectedCategory = category;
    }

    const allListings = await Listing.find(filter);
    res.render("listings/index.ejs", { allListings, selectedCategory });
};

module.exports.showNew=(req,res)=>{
    console.log(req.user);
    res.render("listings/new.ejs");
};

async function geocodeLocation(location, country) {
    const query = country ? `${location}, ${country}` : location;
    const response = await geocodingClient
        .forwardGeocode({
            query,
            limit: 1
        })
        .send();
    return response.body.features?.[0]?.geometry || null;
}

module.exports.addNew = async (req, res) => {
    let newListing = new Listing(req.body.listing);
    const geometry = await geocodeLocation(
        req.body.listing.location,
        req.body.listing.country
    );
    if (!geometry) {
        req.flash("error", "Could not find coordinates for that location.");
        return res.redirect("/listings/new");
    }
    newListing.owner = req.user._id;
    if (req.file) {
        let url = req.file.secure_url || req.file.url;
        let filename = req.file.public_id;
        newListing.image = { url, filename };
    }
    newListing.geometry = geometry;
    await newListing.save();
    req.flash("success", "New Listing created !!");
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
    let originalUrl=listing.image.url;
    originalUrl=originalUrl.replace("/upload","/upload/h_25,w_50");
    res.render("listings/edit.ejs",{listing,originalUrl});
};

module.exports.editListing=async(req, res)=>{
    let{id}=req.params;
    let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing},{new:true});
    if(req.body.listing?.location){
        const geometry = await geocodeLocation(
            req.body.listing.location,
            req.body.listing.country
        );
        if(geometry){
            listing.geometry = geometry;
        }
    }
    if(typeof req.file !== "undefined"){
        let url = req.file.secure_url || req.file.url;
        let filename = req.file.public_id;
        listing.image={url,filename};
    }
    await listing.save();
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