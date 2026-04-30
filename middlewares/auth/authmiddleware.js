const isAuthenticated=(req,res,next)=>{
    if(req.isAuthenticated()){
        return next();
    }
    else{
        res.redirect('/auth/sign-in?error=Please Sign In To Access This Page');
    }
}
module.exports={isAuthenticated};   