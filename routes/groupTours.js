const express = require('express');
const router = express.Router();
const GroupTour = require('../models/GroupTour');

const upload = require('../utils/upload');

// POST a new Group Tour
router.post('/group-tours', upload.single('dashboardImage'), async (req, res) => {
    try {
        const { heading, subheading, continents } = req.body;
        if (!req.file) return res.status(400).json({ message: 'Dashboard image required' });
        if (!heading || !subheading || !continents) return res.status(400).json({ message: 'Missing required fields' });

        const continentsArray = JSON.parse(continents); // expects JSON string from client
        const groupTour = new GroupTour({
            dashboardImage: req.file.path,
            heading,
            subheading,
            continents: continentsArray
        });
        await groupTour.save();
        res.status(201).json({ message: 'Group tour created', groupTour });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }
});

// GET all Group Tours
router.get('/group-tours', async (req, res) => {
    try {
        const tours = await GroupTour.find();
        res.json({ tours });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single Group Tour by ID
router.get('/group-tours/:id', async (req, res) => {
    try {
        const tour = await GroupTour.findById(req.params.id);
        if (!tour) return res.status(404).json({ message: 'Group tour not found' });
        res.json(tour);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
router.get('/group-tours-continent', async (req, res) => {
    try {
        const groupTours = await GroupTour.find({}, 'contents'); // only fetch contents field
        // Merge all contents from multiple tours (optional, remove duplicates)
        const allContents = [];
        groupTours.forEach(gt => {
            gt.contents.forEach(c => {
                if (!allContents.some(existing => existing._id.equals(c._id))) {
                    allContents.push(c);
                }
            });
        });

        res.json(allContents);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
// PUT / update Group Tour
router.put('/group-tours/:id', upload.single('dashboardImage'), async (req, res) => {
    try {
        const { heading, subheading, continents } = req.body;
        const tour = await GroupTour.findById(req.params.id);
        if (!tour) return res.status(404).json({ message: 'Group tour not found' });

        if (req.file) tour.dashboardImage = req.file.path;
        if (heading) tour.heading = heading;
        if (subheading) tour.subheading = subheading;
        if (continents) tour.continents = JSON.parse(continents);

        await tour.save();
        res.json({ message: 'Group tour updated', tour });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE a Group Tour
router.delete('/group-tours/:id', async (req, res) => {
    try {
        const tour = await GroupTour.findByIdAndDelete(req.params.id);
        if (!tour) return res.status(404).json({ message: 'Group tour not found' });
        res.json({ message: 'Group tour deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
