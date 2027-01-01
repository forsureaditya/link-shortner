// now we have to work with mongoose 
const {v4:uuidv4} = require('uuid');
const { setuid } = require('../service/auth.js');
//step 1:
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/usersdetails').then(()=>{
    console.log("database connection successful")
}).catch((err)=>{
    console.log(err);
});
// step2 : 
const schema = new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})
// step 3 to make model
const table = mongoose.model('table',schema);
function handlegetrequest(req,res){
    return res.render('../views/signuploginbutton.ejs');
}

function handlepostrequest(req,res){
    const action = req.body.action;
    if(action === 'login'){
        return res.redirect('/users/login');
    }
    else if(action === 'signup'){
        return res.redirect('/users/signup');
    }
}
function handlegetrequestsignup(req,res){
    return res.render('../views/signup.ejs');
}
async function handlepostrequestsignup(req,res){
    const username = req.body.username;
    const password = req.body.password;
    const email = req.body.email;
    await table.create({
        username:username,
        password:password,
        email:email
    });
    return res.send("signup successful");
}
function handlegetrequestlogin(req,res){
    return res.render('../views/login.ejs');
}
async function handlepostrequestlogin(req,res){
    // authenticate the user
        const username = req.body.username;
        const password = req.body.password;
        let user = await table.findOne({
            username: username,
            password: password
        });
    if(user === null){
        return res.send("invalid username or password");
    }
    else{
    const sessionid = uuidv4();
    setuid(sessionid, user);
    res.cookie('sessionid', sessionid);
    req.user = user;
    return res.redirect('/url');
    }
}
module.exports = {
    handlegetrequest,
    handlegetrequestsignup,
    handlepostrequestsignup,
    handlegetrequestlogin,
    handlepostrequestlogin,
    handlepostrequest
}
