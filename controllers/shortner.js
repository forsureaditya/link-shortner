const { URL } = require('../model/userdb.js');
const { nanoid } = require('nanoid');
async function handlegetreqonurl(req,res){
    // will show a form which will contain some sort of information
    let data = await URL.find({createdBy:req.user._id});
    return res.render('../views/shortnerd.ejs',{
        data:data
    });
}

async function handlepostreqonurl(req,res){
    const url = req.body.url;
    const shortId = nanoid(6);
    await URL.create({
        redirectURL: url, 
        shortId:shortId,    
        visitHistory:[],
        createdBy:req.user._id
    });
    return res.send(`url has been shortened : http://localhost:8000/url/${shortId}`);
}
async function handlegetreqonshorturl(req,res){
    const shortId = req.params.shortId;
    let data = await URL.findOneAndUpdate({shortId:shortId},{$push:{visitHistory:{timestamp:Date.now()}}});
    if(data === null){
        return res.send("invalid url");
    }
    else{
        return res.redirect(data.redirectURL);   
    }
}
module.exports = {
    handlegetreqonurl,
    handlepostreqonurl,
    handlegetreqonshorturl
}