const travel = (req, res) => {
    const trips = [
        {
            name: 'Gale Reef',
            image: 'reef1.jpg',
            description: 'Sed et augue lorem. In sit amet placerat arcu.'
        },
        {
            name: 'Dawson’s Reef',
            image: 'reef2.jpg',
            description: 'Integer magna leo, posuere et dignissim vitae.'
        },
        {
            name: 'Claire’s Reef',
            image: 'reef3.jpg',
            description: 'Donec sed felis risus. Nulla facilisi.'
        }
    ];

    res.render('travel', {
        title: 'Travlr Getaways',
        trips: trips
    });
};

module.exports = {
    travel
};