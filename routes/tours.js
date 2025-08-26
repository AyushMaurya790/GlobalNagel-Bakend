const express = require('express');
const router = express.Router();
const Tour = require('../models/Tour');
const Destination = require('../models/Destination');
const auth = require('../middleware/auth'); // Use if protected POST
const multer = require('multer');
const path = require('path');

// GET /api/tours?destinationId={id} - list all tours for a destination
router.get('/tours', async (req, res) => {
    try {
        const { destinationId } = req.query;
        const filter = destinationId ? { destination: destinationId } : {};
        const tours = await Tour.find(filter).populate('destination', 'title');
        res.json(tours);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/tours/:id - tour details
router.get('/tours/:id', async (req, res) => {
    try {
        const tour = await Tour.findById(req.params.id).populate('destination', 'title');
        if (!tour) return res.status(404).json({ message: 'Tour not found' });
        res.json(tour);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// Multer storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // folder to store uploaded images
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); // unique filename
    }
});

const upload = multer({ storage });

// POST /api/tours with image upload
router.post('/tours', auth, upload.single('dashboardImage'), async (req, res) => {
    try {
        // Access fields from req.body
        const destinationId = req.body.destinationId;
        const title = req.body.title;
        const duration = req.body.duration;
        const countries = req.body.countries;
        const cities = req.body.cities;
        const itinerary = req.body.itinerary ? JSON.parse(req.body.itinerary) : [];
        const inclusions = req.body.inclusions ? JSON.parse(req.body.inclusions) : [];
        const highlights = req.body.highlights ? JSON.parse(req.body.highlights) : [];
        const departureCities = req.body.departureCities ? JSON.parse(req.body.departureCities) : [];
        const departureDates = req.body.departureDates ? JSON.parse(req.body.departureDates) : [];
        const packagePrice = req.body.packagePrice;
        const category = req.body.category;
        const terms = req.body.terms;
        const gst = req.body.gst;
        const tcs = req.body.tcs;

        // Validate destination
        const destinationExists = await Destination.findById(destinationId);
        if (!destinationExists) return res.status(404).json({ message: 'Destination not found' });

        const tour = new Tour({
            destination: destinationId,
            title,
            duration,
            countries,
            cities,
            itinerary,
            inclusions,
            highlights,
            departureCities,
            departureDates,
            packagePrice,
            category,
            dashboardImage: req.file ? req.file.path : undefined,
            terms,
            gst,
            tcs
        });

        await tour.save();
        res.status(201).json({ message: 'Tour added', tour });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
});


// DELETE /api/tours/:id - delete a tour (protected)
router.delete('/tours/:id', auth, async (req, res) => {
    try {
        const tour = await Tour.findByIdAndDelete(req.params.id);
        if (!tour) return res.status(404).json({ message: 'Tour not found' });
        res.json({ message: 'Tour deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
