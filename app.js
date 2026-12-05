
if(process.env.NODE_ENV !="Production"){
require('dotenv').config()
}


const express = require("express");
const app = express();
const mongoose = require("mongoose");
const listing = require("./Models/listing.js")
const path = require("path");
const methodOverride = require("method-override")
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js")
const {listingSchema,reviewSchema} = require("./Schema.js");
const review = require("./Models/review.js")
const listingRouter = require("./routes/listings.js")
const reviewRouter = require("./routes/reviews.js")
const userRouter = require("./routes/user.js")
const session = require("express-session")
const MongoStore = require('connect-mongo');
const flash = require("connect-flash")
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./Models/user.js")

const dbUrl = process.env.ATLASDB_URL;

main().then((res)=>{
    console.log("connection successful");
    
}).catch(err => console.log(err));

async function main() {
 await mongoose.connect(dbUrl);

};

app.listen(8080,()=>{
    console.log("StaySphere is listening at port 8080");
    
});


app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate)
app.use(express.static(path.join(__dirname,"/public")))

 
   const store = MongoStore.create({ 
    mongoUrl: dbUrl,
    touchAfter: 24 * 3600
   })
 

 store.on("error",(err)=>{
    console.log("Error occured in session",err)});

app.use(session({store: store,secret: process.env.SECRET, resave: false, saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
}))
app.use(flash())
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

 



passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
    res.locals.currUser = req.user || null;

    console.log("Middleware executed!");
    console.log("Current User:", res.locals.currUser);

    next();
});




// app.get("/testlisting",async(req,res)=>{
//   const newListing = new listing({
//     title: "ambert resort",
//     description: "available for tourists and couple",
//     price: 1200,
//     location: "goa",
//     country: "India"
//   })
//   await newListing.save();
//   res.send("Resort listed ");
// })

app.use("/listings",listingRouter)
app.use("/listings/:id/reviews",reviewRouter)
app.use("/",userRouter)



// app.all("/{*splat}",(req,res,next)=>{
//   next(new ExpressError(404,"Page not found!"))
// })



// Custom Error Handler Middleware
// app.use((err,req,res,next)=>{
//   let {statusCode=500,message="Something went wrong"} = err;
//   res.status(statusCode).render("Error.ejs",{message})
//   // res.status(statusCode).send(message);
// }) 

app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    let { statusCode = 500, message = "Something went wrong" } = err;

    res.status(statusCode).render("Error.ejs", { message });
});



