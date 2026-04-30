const express =require('express');
const authRoute = require('./authRoute/index');
const pageroute = require('./pageRoute');
const {isAuthenticated } = require('../middlewares/auth/authmiddleware');
const route = express.Router();


route.use('/auth',authRoute);
route.use('/', isAuthenticated, pageroute);
route.use('/pages', isAuthenticated,pageroute);

module.exports=route;