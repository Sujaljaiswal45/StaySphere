const listing = require("../Models/listing.js")
const review = require("../Models/review.js");


module.exports.createReview = async (req, res) => {
    let { id } = req.params;

    let foundListing = await listing.findById(id);

    if (!foundListing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    let newReview = new review(req.body.review);
    newReview.author = req.user._id;
    console.log(newReview);
    
    foundListing.reviews.push(newReview);
  
  
    await newReview.save();
    await foundListing.save();

    req.flash("success", "New review added!");

    res.redirect(`/listings/${id}`);
}

module.exports.destroyReview = async (req,res)=>{
  let {id,reviewId} = req.params;
  await listing.findByIdAndUpdate(id,{$pull:{reviews: reviewId}})
  await review.findByIdAndDelete(reviewId);
req.flash("success","review deleted")

  res.redirect(`/listings/${id}`)
}