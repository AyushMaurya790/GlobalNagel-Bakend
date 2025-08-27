const express = require('express');
const router = express.Router();
const multer = require('../utils/upload');
const GroupTourTrip = require('../models/GroupTourContent');
const GroupTourContent = require('../models/GroupTourContent'); // <--- Importa

// POST a new Trip under a continent
router.post('/group-tour-trips', multer.single('tripImage'), async (req, res) => {
    try {
        const { continentId, heading, subheading, totalDays, totalCountries, totalCities, departureMonths, costPerPerson } = req.body;
        if (!req.file) return res.status(400).json({ message: 'Trip image is required' });

        const parsedMonths = departureMonths ? JSON.parse(departureMonths) : [];

        const trip = new GroupTourTrip({
            continentId,
            tripImage: req.file.path,
            heading,
            subheading,
            totalDays,
            totalCountries,
            totalCities,
            departureMonths: parsedMonths,
            costPerPerson
        });

        await trip.save();
        res.json({ message: 'Group Tour Trip created', trip });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET all trips for a specific continent
router.get('/group-tour-trips/:continentId', async (req, res) => {
    try {
        const trips = await GroupTourTrip.find({ continentId: req.params.continentId });
        res.json(trips);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT trip by ID
router.put('/group-tour-trips/:id', multer.single('tripImage'), async (req, res) => {
    try {
        const trip = await GroupTourTrip.findById(req.params.id);
        if (!trip) return res.status(404).json({ message: 'Trip not found' });

        const { heading, subheading, totalDays, totalCountries, totalCities, departureMonths, costPerPerson } = req.body;
        if (heading) trip.heading = heading;
        if (subheading) trip.subheading = subheading;
        if (totalDays) trip.totalDays = totalDays;
        if (totalCountries) trip.totalCountries = totalCountries;
        if (totalCities) trip.totalCities = totalCities;
        if (departureMonths) trip.departureMonths = JSON.parse(departureMonths);
        if (costPerPerson) trip.costPerPerson = costPerPerson;
        if (req.file) trip.tripImage = req.file.path;

        await trip.save();
        res.json({ message: 'Group Tour Trip updated', trip });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE trip by ID
router.delete('/group-tour-trips/:id', async (req, res) => {
    try {
        const trip = await GroupTourTrip.findByIdAndDelete(req.params.id);
        if (!trip) return res.status(404).json({ message: 'Trip not found' });
        res.json({ message: 'Group Tour Trip deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
