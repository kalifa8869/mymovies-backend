var express = require('express');
var router = express.Router();
router.get('/movie', (req, res) => {

    const url = 'https://api.themoviedb.org/3/discover/movie';
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZTg4YzM2ZmMyNDNjMmUxODljM2NlZTllZGUwZWU1ZSIsIm5iZiI6MTc2Mjk0MDA1Mi45OTUwMDAxLCJzdWIiOiI2OTE0NTQ5NDRlZjcyYjYxMmUzMWJmMjEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Zbs-_AQ5zHvBNoWbGyQ-oM4J0K4Ad_hE3GSiLbAzO3Y'
        }
    };

    fetch(url, options)
        .then(res => res.json())
        .then(json => res.json({ now: json }))
        .catch(err => console.error(err));

    
});


module.exports = router;
