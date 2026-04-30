const express =require('express');
const {resetpasswordController,otpcontroller,verifyOtpcontroller,signUpcontroller,signIncontroller,registerUserController,signInUserController,logoutController,changePasswordController,passwordController,forgotPasswordController, verifyUserController,resetshowpasswordController} = require('../../controllers/auth/authController');
const route = express.Router();
const passport = require('../../middlewares/auth/passportmiddleware');

route.get('/sign-in',signIncontroller);
route.get('/sign-up',signUpcontroller);
route.post('/signInUser',passport.authenticate('local',{failureRedirect:'/auth/sign-up?error=Registration Failed'}),signInUserController);
route.post('/registerUser',registerUserController);
route.get('/logout',logoutController);
route.get('/change-password', changePasswordController);
route.post('/change-password', passwordController);
route.get('/forgot-password',forgotPasswordController);
route.post('/verifyUser', verifyUserController);
route.get('/verify-otp/:id', verifyOtpcontroller);
route.post('/verify-otp/:id', otpcontroller);
route.get('/reset-password/:id', resetshowpasswordController);
route.post('/reset-password/:id', resetpasswordController);


module.exports=route;