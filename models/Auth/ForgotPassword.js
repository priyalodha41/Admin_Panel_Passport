const mongoose = require('mongoose');


const resetPasswordSchema = new mongoose.Schema({
    
    UserId:{
        type:String,
    },
    otp:{
        type:Number,
    }
}); 

module.exports = mongoose.model('ResetPassword', resetPasswordSchema);