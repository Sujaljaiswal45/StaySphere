const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const listing = require("../Models/listing.js")
const {isLoggedIn, isOwner} = require("../middleware.js");
const { populate } = require("../Models/review.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage })
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../Schema.js");


const ListingController = require("../Controller/Listing.js")



const validateListing = (req,res,next) => {
  let {error} = listingSchema.validate(req.body);
  if(error){
    let errMsg = error.details.map((el)=>el.message).join(",");
    throw new ExpressError(400,errMsg)
  } else {
    next();
  }
}



//Index Route
router.get("/", wrapAsync(ListingController.indexRoute));


//new route

router.get("/new",isLoggedIn,ListingController.renderNewForm)

// create route

router.post("/", isLoggedIn, upload.single("listing[image]"),wrapAsync(ListingController.createRoute));

//Edit Route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(ListingController.editRoute));

//Update Route
router.put("/:id",isLoggedIn,isOwner,upload.single("listing[image]"),wrapAsync(ListingController.updateRoute));

// Delete route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(ListingController.deleteRoute))


//Show route

router.get("/:id", wrapAsync(ListingController.showRoute));

module.exports = router;