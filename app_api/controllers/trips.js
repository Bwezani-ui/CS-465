const mongoose = require('mongoose');
const Trip = mongoose.model('trips');


const tripsList = async function (req, res) {
    try {
        const trips = await Trip.find({});

        res.status(200).json(trips);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const tripsFindByCode = async function (req, res) {
    try {
        const trip = await Trip.findOne({
            code: req.params.tripCode
        });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        res.status(200).json(trip);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const tripsAddTrip = async function (req, res) {
    try {
        const trip = await Trip.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });

        res.status(201).json(trip);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


const tripsUpdateTrip = async function (req, res) {
    try {
        const trip = await Trip.findOneAndUpdate(
            {
                code: req.params.tripCode
            },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
            {
                new: true
            }
        );

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        res.status(201).json(trip);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


const tripsDeleteTrip = async function (req, res) {
    try {
        const trip = await Trip.findOneAndDelete({
            code: req.params.tripCode
        });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        res.status(200).json(trip);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


module.exports.tripsList = tripsList;
module.exports.tripsFindByCode = tripsFindByCode;
module.exports.tripsAddTrip = tripsAddTrip;
module.exports.tripsUpdateTrip = tripsUpdateTrip;
module.exports.tripsDeleteTrip = tripsDeleteTrip;