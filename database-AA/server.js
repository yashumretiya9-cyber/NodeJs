const express = require("express");
const app = express();
const {default: chalk} = require("chalk");
const cookieparser = require("cookie-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieparser());
app.use(bcrypt);

app.get("/",(req,res)=>{
    res.cookie("token","djjvbsrfjjhvbf");
    res.send("Server HomePage");
});

// bcrypt 
// 1.encrypt
//password ==> salt(10) ==> hash ==> hash+ salt

// 2.decrypt(compare)
app.get("/register",(req,res)=>{
    bcrypt.hash("123456",salt,(err,hash)=>{
    console.log(hash);
});
res.send("Register Page");

});

app.get('/create',( req, res ) => {
    let email = 'test@user.com'
    let token = jwt.sign({email},'aabbccdd')
    res.cookie('token',token)
    res.send("Token Created And Save") 
});

// website
// login(username, password | | token(username, token save into your browser) ) ---- > server --- > profile
// (login req) saved post (token will send with all req) --- > server --- > saved post ---- > server ---- > website
// 401 unauthorized, can't access (cause : token removed form browser)



app.listen(3000,()=>{
    console.log(chalk.bgBlue ("Ae Halooooooo 🚴🚴🚴🚴🚴"));
});