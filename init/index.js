require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const mongoose=require("mongoose");
const Listing=require("../models/listing.js");
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
const initData=require("./data.js");
const mbxGeoCoding=require("@mapbox/mapbox-sdk/services/geocoding");
const geocodingClient=mbxGeoCoding({accessToken: process.env.MAP_TOKEN});

async function main(){
    await mongoose.connect(MONGO_URL);
}

main().then(()=>{
    console.log("Connection succesful");
}).catch((err)=>{
    console.log(err);
})

const init = async()=>{
    await Listing.deleteMany({});
    const seededData = [];
    for (const obj of initData.data) {
        const query = obj.country ? `${obj.location}, ${obj.country}` : obj.location;
        const response = await geocodingClient
            .forwardGeocode({ query, limit: 1 })
            .send();
        const geometry = response.body.features?.[0]?.geometry;
        seededData.push({
            ...obj,
            owner: '6b0ad4a26f8a7dc1a0281ec1',
            ...(geometry ? { geometry } : {})
        });
    }
    await Listing.insertMany(seededData);
    console.log("Data saved succesfully");
    await mongoose.disconnect();
}

init();