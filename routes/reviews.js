const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const listing = require("../Models/listing.js")
const {listingSchema,reviewSchema} = require("../Schema.js");
const ExpressError = require("../utils/ExpressError.js")
const review = require("../Models/review.js");
const { isLoggedIn, isReviewAuthor } = require("../middleware.js");

const reviewController = require("../Controller/Review.js")


const validateReviews = (req,res,next) => {
  let {error} = reviewSchema.validate(req.body);
  if(error){
    let errMsg = error.details.map((el)=>el.message).join(",");
    throw new ExpressError(400,errMsg)
  } else {
    next();
  }
}

// review
// post  review route
router.post("/",isLoggedIn, validateReviews, wrapAsync(reviewController.createReview));

// post delete route

router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destroyReview));

module.exports = router;