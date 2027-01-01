const express = require('express');
const router = express.Router();
const {
    handlegetrequest,
    handlegetrequestsignup,
    handlepostrequestsignup,
    handlegetrequestlogin,
    handlepostrequestlogin,
    handlepostrequest
} = require('../controllers/users');
const { model } = require('mongoose');
router.get('/',handlegetrequest); // page load 
router.post('/',handlepostrequest);
router.get('/signup',handlegetrequestsignup); //will handle the signup request
router.post('/signup',handlepostrequestsignup); // will send store information in database
router.get('/login',handlegetrequestlogin);// will reload the page and will show form to login
router.post('/login',handlepostrequestlogin);//will authenticate wheather it is correct or not

module.exports = {router};