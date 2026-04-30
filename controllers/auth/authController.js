const User = require('../../models/User/UserModel');
const bcrypt = require('bcrypt');
const passport = require('../../middlewares/auth/passportmiddleware');
const otpGenerator = require('otp-generator');
const ResetPassword = require('../../models/Auth/ForgotPassword');
const transporter  = require('../../middlewares/nodemailer/transporter');


const signIncontroller = (req,res)=>{
    res.render('sign-in');
}   
const signUpcontroller = (req,res)=>{
    res.render('sign-up');
}

const signInUserController = passport.authenticate('local', {
    successRedirect: '/pages/dashboard',
    failureRedirect: '/auth/sign-in?error=Invalid Credentials'
});
const registerUserController = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.redirect('/auth/sign-up?error=Email already registered');
        }

        const hashPassword = await bcrypt.hash(password, 12);

        await User.create({
            name,
            email,
            password: hashPassword
        });

        res.redirect('/auth/sign-in?success=Registered Successfully');

    } catch (err) {
        console.log(err);
        res.redirect('/auth/sign-up?error=Something went wrong');
    }
};
const logoutController = (req,res)=>{
    
   req.logout((err)=>{
    if(err){
        console.log(err);
        return res.redirect('/pages/dashboard?error=Something Went Wrong');
    }   
    else{
        return res.redirect('/auth/sign-in?success=User Logged Out Successfully');
    }
   });
}
const changePasswordController = async(req,res)=>{
     // const {UserId} = req.cookies;
    const {id}= req.user;
    const user = await User.findById(id);
    res.render('change-password', {user});

}
const passwordController = async (req,res)=>{
    try {
        let user = await User.findById(req.user.id);
        if(!user){
            return res.redirect('/auth/sign-in?error=User Not Found');
        }  
        await bcrypt.compare(req.body.oldPassword, user.password, async (err, result) => {
            if (result) {
                if(req.body.newPassword !== req.body.confirmPassword){
                    return res.redirect('/auth/change-password?error=New Password And Confirm New Password Must Be Same');
                }   
                else{
                let hashPassword = await bcrypt.hash(req.body.newPassword, 12); 
                await User.findByIdAndUpdate(req.user.id, { password: hashPassword });
                // res.clearCookie('UserId');
                return res.redirect('/auth/sign-in?success=Password Changed Successfully, Please Sign In Again');
                }
            }
            return res.redirect('/auth/change-password?error=Invalid Old Password');
        });
    }catch (err) {
        console.log(err);
        res.redirect('/auth/sign-in?error=Something Went Wrong');
    }
}
const forgotPasswordController = (req,res)=>{
    res.render('forgot-password');
}
const verifyUserController = async(req,res)=>{
    try{
        const user=await User.findOne({email:req.body.email})
        const resetUser= await ResetPassword.findOne({UserId:user._id});

            const otp = otpGenerator.generate(4, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false
            });

           if(user){
             if(!resetUser){
                await ResetPassword.create({UserId:user._id,otp});
            }else{
                await ResetPassword.findByIdAndUpdate(resetUser._id, {otp});
            }
            console.log("Generated OTP:", otp);

            await transporter.sendMail({
                from: process.env.SMTP_USER,
                to: user.email,
                subject: "Password Reset OTP",
                html: `
    <div style="font-family: Arial, sans-serif; background-color: #f4f6f8; padding: 20px;">
  <div style="max-width: 500px; margin: auto; background: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
    
    <!-- Header Image -->
    <div style="text-align: center; background: #4CAF50; padding: 20px;">
      <img src="https://cdn-icons-png.flaticon.com/512/3064/3064197.png" alt="Security" width="80" />
    </div>

    <!-- Content -->
    <div style="padding: 30px; text-align: center;">
      <h2 style="color: #333;">Password Reset Request</h2>
      <p style="color: #555; font-size: 14px;">
        We received a request to reset your password. Use the OTP below to proceed.
      </p>

      <!-- OTP Box -->
      <div style="margin: 25px 0;">
        <span style="
          display: inline-block;
          padding: 15px 25px;
          font-size: 22px;
          letter-spacing: 5px;
          background: #f1f1f1;
          border-radius: 8px;
          color: #333;
          font-weight: bold;
        ">
          ${otp}
        </span>
      </div>

      <p style="color: #777; font-size: 13px;">
        This OTP is valid for <b>10 minutes</b>. Do not share it with anyone.
      </p>

      <p style="color: #999; font-size: 12px; margin-top: 20px;">
        If you didn’t request this, you can safely ignore this email.
      </p>
    </div>

    <!-- Footer -->
    <div style="background: #f4f4f4; text-align: center; padding: 15px;">
      <p style="font-size: 12px; color: #888;">
        © 2026 Your Company. All rights reserved.
      </p>
    </div>

  </div>
                </div>`
            });
            res.redirect(`/auth/verify-otp/${user._id}?success=OTP Sent To Your Email Successfully`);
           }else{
            return res.redirect('/auth/forgot-password?error=User Not Found');
           }
        }
        catch(err){
        console.log(err);
        res.redirect('/auth/forgot-password?error=User Not Found');
    }
};
const verifyOtpcontroller=async(req,res)=>{
    const {id}=req.params;
    res.render('verify-otp',{id});
}
const otpcontroller= async(req,res)=>{
     const {id}=req.params;
     const {otp}=req.body;

    try{
        const resetUser= await ResetPassword.findOne({UserId:id});
        if(resetUser.otp.toString() === otp.toString()){
           return res.redirect(`/auth/reset-password/${id}`);
        }
        return res.redirect(`/auth/verify-otp/${id}?error=Invalid OTP`);

    }catch(err){  
        return res.redirect(`/auth/verify-otp/${id}?error=Something Went Wrong`);
    }
};
const resetshowpasswordController = async(req,res)=>{
    const {id}=req.params;
    res.render('reset-password',{id});
}
const resetpasswordController=async(req,res)=>{
    
    const {newPassword,confirmPassword}=req.body;
    const {id}=req.params;
    if(newPassword !== confirmPassword){
        return res.redirect(`/auth/reset-password/${id}?error=New Password And Confirm New Password Must Be Same`);
    }
    else{
        const hashpassword=await bcrypt.hash(newPassword,12);
        const user = await User.findById(id);
        await User.findByIdAndUpdate(id,{password:hashpassword}); 
        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: user.email,
    subject: "Password Reset Successful",
    html: `
    <div style="font-family: Arial, sans-serif; background-color: #f4f6f8; padding: 20px;">
        <div style="max-width: 500px; margin: auto; background: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
        
        <!-- Header -->
        <div style="text-align: center; background: #4CAF50; padding: 20px;">
            <img src="https://cdn-icons-png.flaticon.com/512/845/845646.png" alt="Success" width="80" />
        </div>

        <!-- Content -->
        <div style="padding: 30px; text-align: center;">
            <h2 style="color: #333;">Password Reset Successful</h2>
            
            <p style="color: #555; font-size: 14px;">
            Your password has been successfully updated.
            </p>

            <p style="color: #555; font-size: 14px;">
            You can now log in using your new password.
            </p>

            <!-- Button -->
            <div style="margin: 25px 0;">
            <a href="http://localhost:4000/auth/sign-in" style="
                text-decoration: none;
                background: #4CAF50;
                color: white;
                padding: 12px 25px;
                border-radius: 5px;
                font-size: 14px;
                display: inline-block;
            ">
                Sign In
            </a>
            </div>

            <p style="color: #777; font-size: 13px;">
            If you did not perform this action, please contact support immediately.
            </p>
        </div>

        <!-- Footer -->
        <div style="background: #f4f4f4; text-align: center; padding: 15px;">
            <p style="font-size: 12px; color: #888;">
            © 2026 Your Company. All rights reserved.
            </p>
        </div>

        </div>
    </div>
    `
        });
        console.log(user.email);
        return res.redirect('/auth/sign-in?success=Password Reset Successfully, Please Sign In With Your New Password');
    }

}
module.exports={verifyOtpcontroller,resetshowpasswordController,resetpasswordController,otpcontroller,verifyUserController,signIncontroller,signUpcontroller,registerUserController,signInUserController,logoutController,changePasswordController,passwordController,forgotPasswordController};
