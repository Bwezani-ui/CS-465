var express = require('express');
var router = express.Router();

var travelController = require('../controllers/travel');


router.get('/', function(req, res, next) {
    res.redirect('/travel');
});


router.get('/travel', travelController.travel);

module.exports = router;