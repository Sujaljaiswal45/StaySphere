const mongoose = require("mongoose");
const initData = require("./data.js");
const listing = require("../Models/listing.js");

main().then((res)=>{
    console.log("connection successful");
    
}).catch(err => console.log(err));

async function main() {
 await mongoose.connect('mongodb://127.0.0.1:27017/StaySphere');
};


const initDB = async () => {
    await listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj, owner: "6b0946a6f8db4656393f539f"}));
    await listing.insertMany(initData.data);
    console.log("data initialize");
}

initDB();