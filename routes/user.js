const express = require("express");
const router = express.Router();
const User = require("../Models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");


const userController = require("../Controller/User.js")




router.get("/signup",(req,res)=>{
    res.render("./user/signup.ejs")
})

router.post("/signup", wrapAsync(userController.renderSignupForm));

router.get("/login",(req,res)=>{
     res.render("./user/login.ejs")
})
 
router.post("/login",saveRedirectUrl,passport.authenticate("local",{failureRedirect: "/login",failureFlash:true}),userController.renderLoginForm)

router.get("/logout",userController.renderLogoutForm)

module.exports = router