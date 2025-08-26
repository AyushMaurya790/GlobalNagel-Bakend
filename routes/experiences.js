const express = require('express');
const router = express.Router();
const Experience = require('../models/Experience');
const Destination = require('../models/Destination');

// GET /api/destinations/:id/experiences
router.get('/destinations/:id/experiences', async (req, res) => {
    try {
        const experiences = await Experience.find({ destination: req.params.id });
        res.json(experiences);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/destinations/:id/experiences/:experienceId
router.get('/destinations/:id/experiences/:experienceId', async (req, res) => {
    try {
        const experience = await Experience.findOne({
            _id: req.params.experienceId,
            destination: req.params.id
        });
        if (!experience) return res.status(404).json({ message: 'Experience not found' });
        res.json(experience);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/destinations/:id/experiences
const auth = require('../middleware/auth'); // Import auth middleware

// POST /api/destinations/:id/experiences (Protected)
router.post('/destinations/:id/experiences', auth, async (req, res) => {
    try {
        const destinationExists = await Destination.findById(req.params.id);
        if (!destinationExists) return res.status(404).json({ message: 'Destination not found' });

        const { title, description, images, highlights } = req.body;
        const experience = new Experience({
            destination: req.params.id,
            title,
            description,
            images,
            highlights
        });
        await experience.save();
        res.status(201).json({ message: 'Experience added', experience });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE /api/destinations/:id/experiences/:experienceId
router.delete('/destinations/:id/experiences/:experienceId', async (req, res) => {
    try {
        const experience = await Experience.findOneAndDelete({
            _id: req.params.experienceId,
            destination: req.params.id
        });
        if (!experience) return res.status(404).json({ message: 'Experience not found' });
        res.json({ message: 'Experience deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
