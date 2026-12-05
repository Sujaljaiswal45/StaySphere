const listing = require("../Models/listing.js")
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;  
const geocodingClient = mbxGeocoding({ accessToken: mapToken }); 

module.exports.indexRoute = async (req,res)=>{
  const allListing = await listing.find({});
  allListing.forEach((item)=>{
    console.log(item.title,item.image);
    
  })
  res.render("listings/index.ejs", {allListing})

}


module.exports.renderNewForm = (req,res)=>{
  res.render("listings/new.ejs")
}

module.exports.createRoute = async (req,res,next)=>{
//  let result = listingSchema.validate(req.body);
//  console.log(result); 
let response = await geocodingClient
        .forwardGeocode({
            query: req.body.listing.location,
            limit: 1,
        })
        .send();

let url = req.file.path;
let filename = req.file.filename;
console.log(url,"...",filename);

const newlisting = new listing(req.body.listing);
newlisting.owner = req.user._id;
newlisting.image = {url,filename};
newlisting.geometry = response.body.features[0].geometry
await newlisting.save();
req.flash("success","new listing created")
res.redirect("/listings")
}

module.exports.editRoute = async (req,res)=>{
    let {id} = req.params;
const show = await listing.findById(id);
res.render("listings/edit.ejs",{listing:show})
}

module.exports.updateRoute = async (req,res)=>{
    let {id} = req.params;
let listing = await listing.findByIdAndUpdate(id,{...req.body.listing});

if(typeof req.file !== "undefined"){
let url = req.file.path;
let filename = req.file.filename;
listing.image = {url,filename}
await listing.save()
}
res.redirect("/listings")
}

module.exports.deleteRoute = async (req,res)=>{
  let {id} = req.params;
  const deletedListing = await listing.findByIdAndDelete(id);
  console.log(deletedListing);
req.flash("success","listing Deleted")

  res.redirect("/listings")  
}

module.exports.showRoute = async (req, res) => {
    let { id } = req.params;

    const show = await listing.findById(id)
        .populate({path:"reviews",populate:{path:"author"},})
        .populate("owner");
   
   
    if (!show) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", { listing: show });
}
     




