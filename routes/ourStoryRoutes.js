const express = require('express');
const router = express.Router();
const OurStory = require('../models/OurStory');

// POST: Create Our Story content
router.post('/our-story', async (req, res) => {
    try {
        const { heading, services } = req.body;

        if (!services || services.length === 0) {
            return res.status(400).json({ message: "At least one service is required" });
        }

        const ourStory = new OurStory({ heading, services });
        await ourStory.save();

        res.json({ message: "Our Story created successfully", ourStory });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET: Fetch Our Story content
router.get('/our-story', async (req, res) => {
    try {
        const story = await OurStory.find();
        res.json(story);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT: Update Our Story
router.put('/our-story/:id', async (req, res) => {
    try {
        const { heading, services } = req.body;
        const story = await OurStory.findById(req.params.id);

        if (!story) return res.status(404).json({ message: "Our Story not found" });

        if (heading) story.heading = heading;
        if (services) story.services = services;

        await story.save();
        res.json({ message: "Our Story updated successfully", story });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE: Remove Our Story
router.delete('/our-story/:id', async (req, res) => {
    try {
        const story = await OurStory.findByIdAndDelete(req.params.id);
        if (!story) return res.status(404).json({ message: "Our Story not found" });
        res.json({ message: "Our Story deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
