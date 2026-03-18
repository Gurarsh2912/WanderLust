const express = require("express");
const router = express.Router({ mergeParams: true }); // mergeParams is required to access :id from parent route
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing");
const Review = require("../models/review");
const { isLoggedIn, isAuthor } = require("../middleware.js");

const reviewController = require("../controllers/reviews.js")

// Create a new review
router.post("/", isLoggedIn, wrapAsync(reviewController.createReview));

// Delete a review
router.delete("/:reviewId", isLoggedIn,isAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;
