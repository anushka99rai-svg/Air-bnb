require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const initData = require("./data.js");
const mbxGeoCoding = require("@mapbox/mapbox-sdk/services/geocoding");
const geocodingClient = mbxGeoCoding({ accessToken: process.env.MAP_TOKEN });

async function main() {
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is missing in .env");
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connection succesful");
}

const init = async () => {
    await main();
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
            owner: '6b2e54557d2c06727d9e2e61',
            ...(geometry ? { geometry } : {})
        });
    }
    await Listing.insertMany(seededData);
    console.log("Data saved succesfully");
    await mongoose.disconnect();
};

init().catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
});