const express = require('express');
const router = express.Router();
const BookingSummary = require('../models/BookingSummary');
const Tour = require('../models/Tour');
const auth = require('../middleware/auth');

// -------------------- BOOKINGS --------------------

// GET /api/bookings?tourId=<id>&departureCity=<city>
router.get('/bookings', async (req, res) => {
    try {
        const { tourId, departureCity } = req.query;

        if (!tourId || !departureCity) {
            return res.status(400).json({ message: 'tourId and departureCity are required' });
        }

        const booking = await BookingSummary.findOne({ tour: tourId, departureCity });
        if (!booking) return res.status(404).json({ message: 'Booking summary not found for this city' });

        res.json(booking);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/bookings - create a booking summary (protected)
router.post('/bookings', auth, async (req, res) => {
    try {
        const { tourId, departureCity, departureDate, category, packagePrice, perPerson, cancellationPolicy, enquiryNumber } = req.body;

        const tourExists = await Tour.findById(tourId);
        if (!tourExists) return res.status(404).json({ message: 'Tour not found' });

        const bookingSummary = new BookingSummary({
            tour: tourId,
            departureCity,
            departureDate,
            category,
            packagePrice,
            perPerson,
            cancellationPolicy,
            enquiryNumber
        });

        await bookingSummary.save();
        res.status(201).json({ message: 'Booking summary created', bookingSummary });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/bookings/:id - update booking summary (protected)
router.put('/bookings/:id', auth, async (req, res) => {
    try {
        const booking = await BookingSummary.findById(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking summary not found' });

        Object.assign(booking, req.body);
        await booking.save();

        res.json({ message: 'Booking summary updated', booking });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE /api/bookings/:id - delete booking summary (protected)
router.delete('/bookings/:id', auth, async (req, res) => {
    try {
        const booking = await BookingSummary.findByIdAndDelete(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking summary not found' });

        res.json({ message: 'Booking summary deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
