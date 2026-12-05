const User = require("../Models/user.js");

module.exports.renderSignupForm = async(req,res,next)=>{
    try {
   let {username,email,password} = req.body;
   let newUser = new User({email,username});
   const registeredUser = await User.register(newUser,password);
   console.log(registeredUser)
   req.login(registeredUser,(err)=>{
    if(err){
        return next(err);
    }
     req.flash("success"," user registered successfully")
      return res.redirect("/listings")
   })
    } catch (e) {
        req.flash("error",e.message)
      return  res.redirect("/signup")
    }
    
}

module.exports.renderLoginForm = async(req,res)=>{
    req.flash("success","Welcome Back to StaySphere")
    let redirectUrl = res.locals.redirectUrl || '/listings'
    res.redirect(redirectUrl)}

module.exports.renderLogoutForm = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
           return next(err);
        }
        req.flash("success","You are logged out successfully");
        res.redirect("/listings")
    })
}