const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
    method: 'GET',
    headers: {
        Accept: 'application/json'
    }
};

const travel = async function (req, res, next) {
    await fetch(tripsEndpoint, options)
        .then(function(response) {
            return response.json();
        })
        .then(function(trips) {
            res.render('travel', {
                title: 'Travlr Getaways',
                trips: trips
            });
        })
        .catch(function(error) {
            res.status(500).send(error.message);
        });
};

module.exports.travel = travel;