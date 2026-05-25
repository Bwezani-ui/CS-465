const express = require('express');
const router = express.Router();

const ctrlTravel = require('../controllers/travel');


router.get('/', (req, res) => {
    res.render('index', {
        title: 'Travlr Getaways'
    });
});


router.get('/travel', ctrlTravel.travel);

module.exports = router;