const mongoose = require("mongoose");
const { data: initdata } = require("./data.js"); // initdata is the array
const Listing = require("../model/listing.js");

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

main().then(() => {
  console.log("connected");
  initDB();
}).catch((err) => {
  console.log(err);
});

const initDB = async () => {
  try {
    await Listing.deleteMany({});
    
    const modifiedData = initdata.map((obj) => ({
      ...obj,
      owner: "68caeb75b66e4a6b254c5b1d",
    }));
    
    await Listing.insertMany(modifiedData);
    console.log("Data initialized");
  } catch (err) {
    console.error("Error initializing data:", err);
  }
};
