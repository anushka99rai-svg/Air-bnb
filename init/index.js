const mongoose=require("mongoose");
const Listing=require("../models/listing.js");
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
const initData=require("./data.js");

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
    initData.data=initData.data.map((obj)=>({...obj,owner:'6b0ad4a26f8a7dc1a0281ec1'}));
    await Listing.insertMany(initData.data);
    console.log("Data saved succesfully");
}

init();