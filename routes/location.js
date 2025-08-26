const express = require('express');
const router = express.Router();
const Continent = require('../models/Continent');
const Country = require('../models/Country');
const Destination = require('../models/Destination');

// GET /api/continents
router.get('/continents', async (req, res) => {
    try {
        const continents = await Continent.find();
        res.json(continents);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/countries?continentId={id}
router.get('/countries', async (req, res) => {
    try {
        const { continentId } = req.query;
        const filter = continentId ? { continent: continentId } : {};
        const countries = await Country.find(filter).populate('continent', 'name');
        res.json(countries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/countries/:id
router.get('/countries/:id', async (req, res) => {
    try {
        const country = await Country.findById(req.params.id).populate('continent', 'name');
        if (!country) return res.status(404).json({ message: 'Country not found' });

        const destinations = await Destination.find({ country: country._id });
        res.json({ ...country.toObject(), destinations });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/destinations
router.post('/destinations', async (req, res) => {
    try {
        const { countryId, title, description, images } = req.body;
        const destination = new Destination({ country: countryId, title, description, images });
        await destination.save();
        res.status(201).json({ message: 'Destination added', destination });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/continents', async (req, res) => {
    try {
        const continents = await Continent.find();
        res.json(continents);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new continent
router.post('/continents', async (req, res) => {
    try {
        const { name } = req.body;
        const continent = new Continent({ name });
        await continent.save();
        res.status(201).json({ message: 'Continent created', continent });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE a continent
router.delete('/continents/:id', async (req, res) => {
    try {
        const continent = await Continent.findByIdAndDelete(req.params.id);
        if (!continent) return res.status(404).json({ message: 'Continent not found' });
        res.json({ message: 'Continent deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// -------------------- COUNTRIES --------------------

// GET countries by continent
router.get('/countries', async (req, res) => {
    try {
        const { continentId } = req.query;
        const filter = continentId ? { continent: continentId } : {};
        const countries = await Country.find(filter).populate('continent', 'name');
        res.json(countries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET country details + destinations
router.get('/countries/:id', async (req, res) => {
    try {
        const country = await Country.findById(req.params.id).populate('continent', 'name');
        if (!country) return res.status(404).json({ message: 'Country not found' });

        const destinations = await Destination.find({ country: country._id });
        res.json({ ...country.toObject(), destinations });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new country
router.post('/countries', async (req, res) => {
    try {
        const { name, continentId, capital, currency, visa, timezone, info } = req.body;
        const country = new Country({
            name,
            continent: continentId,
            capital,
            currency,
            visa,
            timezone,
            info
        });
        await country.save();
        res.status(201).json({ message: 'Country created', country });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE a country
router.delete('/countries/:id', async (req, res) => {
    try {
        const country = await Country.findByIdAndDelete(req.params.id);
        if (!country) return res.status(404).json({ message: 'Country not found' });
        res.json({ message: 'Country deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// -------------------- DESTINATIONS --------------------

// GET all destinations
router.get('/destinations', async (req, res) => {
    try {
        const destinations = await Destination.find().populate('country', 'name');
        res.json(destinations);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new destination
router.post('/destinations', async (req, res) => {
    try {
        const { countryId, title, description, images } = req.body;
        const destination = new Destination({ country: countryId, title, description, images });
        await destination.save();
        res.status(201).json({ message: 'Destination added', destination });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE a destination
router.delete('/destinations/:id', async (req, res) => {
    try {
        const destination = await Destination.findByIdAndDelete(req.params.id);
        if (!destination) return res.status(404).json({ message: 'Destination not found' });
        res.json({ message: 'Destination deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


module.exports = router;
