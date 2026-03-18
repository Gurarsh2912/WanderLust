const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

const listingSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  image: {
  filename: { type: String },
  url: {
    type: String,
    default: "https://www.shutterstock.com/image-photo/cliffs-moher-sunset-ireland-600nw-69524065.jpg"
  }
}
,
  price: Number,
  location: String,
  country: String,
  reviews: [
    {
      type:Schema.Types.ObjectId,
      ref:"Review",
    }
  ],
  owner:{
    type: Schema.Types.ObjectId,
    ref:"User",
  },
});

listingSchema.post("findOneAndDelete", async(listing)=>{
  if(listing){
  await Review.deleteMany({_id :{$in: listing.reviews}})
  }
})

module.exports = mongoose.model("Listing", listingSchema);
