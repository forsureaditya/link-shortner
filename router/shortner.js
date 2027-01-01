const express = require('express');
const rout = express.Router();
const {
    handlegetreqonurl,
    handlepostreqonurl,
    handlegetreqonshorturl
} = require('../controllers/shortner.js');
rout.get('/',handlegetreqonurl);
rout.post('/',handlepostreqonurl);
rout.get('/:shortId',handlegetreqonshorturl);

module.exports = rout;