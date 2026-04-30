const express =require('express');
const {dashboardController,profileController,avatarController} = require('../../controllers/pages/pageController');
const {isAuthenticated } = require('../../middlewares/auth/authmiddleware');
const upload = require('../../middlewares/multer/multermiddleware');
const pageroute = express.Router();

pageroute.get('/dashboard',isAuthenticated, dashboardController);
pageroute.get('/profile', isAuthenticated, profileController);
pageroute.post('/profile/avatar', isAuthenticated, upload.single('avatar'), avatarController);

module.exports=pageroute;
