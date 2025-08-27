const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');
const GroupTourTrip = require('../models/GroupTourTrip'); // <-- MUST be imported
const GroupTourContent = require('../models/GroupTourContent');


// POST new enquiry
router.post('/enquiries', async (req, res) => {
    try {
        const { name, email, phone, continentId, packageId, amount, totalPersons, departureMonth, message } = req.body;

        if (!name || !email || !phone || !continentId || !packageId || !amount || !totalPersons || !departureMonth) {
            return res.status(400).json({ message: 'All fields except message are required' });
        }

        const enquiry = new Enquiry({
            name,
            email,
            phone,
            continentId,
            packageId,
            amount,
            totalPersons,
            departureMonth,
            message
        });

        await enquiry.save();
        res.json({ message: 'Enquiry submitted successfully', enquiry });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET all enquiries
router.get('/enquiries', async (req, res) => {
    try {
        const enquiries = await Enquiry.find()
            .populate('continentId', 'heading')
            .populate('packageId', 'heading subheading totalDays totalCountries totalCities costPerPerson');
        res.json(enquiries);
    } catch (err) {
        console.error(err);  // <-- Add this to see exact errors in console
        res.status(500).json({ message: err.message });
    }
});


// DELETE enquiry
router.delete('/enquiries/:id', async (req, res) => {
    try {
        const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
        if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });
        res.json({ message: 'Enquiry deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
