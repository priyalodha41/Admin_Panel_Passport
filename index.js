const dotenv=require('dotenv');
dotenv.config();
const express =require('express');
const app =express();
const routes =require('./routes/route')
const db = require('./config/db');
const session = require('express-session');
const passport = require('./middlewares/auth/passportmiddleware');

db();
const port = process.env.PORT || 6000;
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: process.env.mysecretkey,
    resave: false,
    saveUninitialized: true,
    cookie:{
        httpOnly: false,
        secure: false,
    }
}));
app.use(passport.initialize());
app.use(passport.session());

app.set('view engine','ejs');
app.use('/', routes);

app.use(express.static('public'));
app.use(express.static('uploads'));

app.listen(port, (err) => {
    if (!err) {
        console.log(`Server is running on http://localhost:${port}`);
    }
});