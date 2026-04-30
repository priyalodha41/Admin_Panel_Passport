const User = require("../../models/User/UserModel");
const fs= require('fs');
const path=require('path');
const dashboardController = async (req,res)=>{
    // const {UserId} = req.cookies;
    const {id}= req.user;
    const user = await User.findById(id);
    res.render('index', {user});
}
const profileController = async(req,res)=>{
 // const {UserId} = req.cookies;
    const {id}= req.user;
    const user = await User.findById(id);
    res.render('profile',{user});
}
const avatarController = async (req, res) => {
    const { id } = req.user;

    const oldUser = await User.findById(id);


    if (oldUser && oldUser.avatar) {
        try {
            const oldpath = path.join(
                __dirname,
                '..', '..',
                'public',
                'uploads',
                oldUser.avatar
            );

            console.log("Deleting:", oldpath);

            await require('fs').promises.unlink(oldpath);

            console.log("Old file removed ✅");
        } catch (err) {
            console.log("Error deleting old file:", err.message);
        }
    }

    await User.findByIdAndUpdate(id, {
        avatar: req.file.filename
    });

    res.redirect('/pages/profile');
};
module.exports={dashboardController, profileController, avatarController};