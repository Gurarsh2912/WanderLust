const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../model/listing.js");
const{isLoggedIn} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require("multer");
const upload = multer({ dest: "uploads/" });

router.get("/", wrapAsync(listingController.index));

router.get("/new",isLoggedIn,listingController.renderNewForm);

router.get("/:id",wrapAsync(listingController.showListing)
);

router.post(
  "/",
  isLoggedIn,
  wrapAsync(listingController.createListing)
);

router.get("/:id/edit",isLoggedIn,wrapAsync(listingController.renderEditForm));

router.put("/:id",isLoggedIn,wrapAsync(listingController.updateListing));

router.delete("/:id",isLoggedIn,wrapAsync(listingController.destroyListing));

module.exports = router;