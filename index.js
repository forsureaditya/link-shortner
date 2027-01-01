// to use express there are three steps
// step 1 
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
const { router } = require('./routers/users.js');

const middle1 = require('./service/middle1.js');

// step 2
app.set('view engine','ejs'); // to set the view engine to ejs
app.use(express.urlencoded({extended:true})); // to parse the data from the form and to get the data from the form we use this middleware
// step 3
app.use(cookieParser()); // to use the cookie parser middleware
app.use('/users',router);
// app.use("route link","kis route par jayenge").

app.use('/url',middle1,require('./routers/shortner.js')); // to use the shortner router
app.listen(8000,()=>console.log("server has been started"));