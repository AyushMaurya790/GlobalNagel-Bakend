const express = require('express');
const router = express.Router();
const TravelTip = require('../models/TravelTip');
const Faq = require('../models/Faq');
const Destination = require('../models/Destination');
const auth = require('../middleware/auth'); // Protect POST/EDIT/DELETE

// -------------------- TRAVEL TIPS --------------------

// GET /api/destinations/:id/travel-tips
router.get('/destinations/:id/travel-tips', async (req, res) => {
    try {
        const tips = await TravelTip.find({ destination: req.params.id });
        res.json(tips);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/destinations/:id/travel-tips (protected)
router.post('/destinations/:id/travel-tips', auth, async (req, res) => {
    try {
        const { tip } = req.body;
        const destinationExists = await Destination.findById(req.params.id);
        if (!destinationExists) return res.status(404).json({ message: 'Destination not found' });

        const travelTip = new TravelTip({ destination: req.params.id, tip });
        await travelTip.save();
        res.status(201).json({ message: 'Travel tip added', travelTip });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE /api/destinations/:id/travel-tips/:tipId (protected)
router.delete('/destinations/:id/travel-tips/:tipId', auth, async (req, res) => {
    try {
        const tip = await TravelTip.findOneAndDelete({
            _id: req.params.tipId,
            destination: req.params.id
        });
        if (!tip) return res.status(404).json({ message: 'Travel tip not found' });
        res.json({ message: 'Travel tip deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// -------------------- FAQs --------------------

// GET /api/destinations/:id/faqs
router.get('/destinations/:id/faqs', async (req, res) => {
    try {
        const faqs = await Faq.find({ destination: req.params.id });
        res.json(faqs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/destinations/:id/faqs (protected)
router.post('/destinations/:id/faqs', auth, async (req, res) => {
    try {
        const { question, answer } = req.body;
        const destinationExists = await Destination.findById(req.params.id);
        if (!destinationExists) return res.status(404).json({ message: 'Destination not found' });

        const faq = new Faq({ destination: req.params.id, question, answer });
        await faq.save();
        res.status(201).json({ message: 'FAQ added', faq });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/destinations/:id/faqs/:faqId (protected)
router.put('/destinations/:id/faqs/:faqId', auth, async (req, res) => {
    try {
        const { question, answer } = req.body;
        const faq = await Faq.findOne({ _id: req.params.faqId, destination: req.params.id });
        if (!faq) return res.status(404).json({ message: 'FAQ not found' });

        if (question) faq.question = question;
        if (answer) faq.answer = answer;
        await faq.save();

        res.json({ message: 'FAQ updated', faq });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE /api/destinations/:id/faqs/:faqId (protected)
router.delete('/destinations/:id/faqs/:faqId', auth, async (req, res) => {
    try {
        const faq = await Faq.findOneAndDelete({ _id: req.params.faqId, destination: req.params.id });
        if (!faq) return res.status(404).json({ message: 'FAQ not found' });
        res.json({ message: 'FAQ deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
