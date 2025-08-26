const express = require('express');
const router = express.Router();
const axios = require('axios');
const MultiRoute = require('../models/MultiRoute');
const auth = require('../middleware/auth');

const GOOGLE_MAPS_API_KEY = 'AIzaSyBQx7m5RcWfgRtYZzvwxRLcMa3Ks-Z0xUI';

// Utility: convert minutes to "Xh Ym"
function formatDuration(minutes) {
    const h = Math.floor(minutes / 60);
    const m = Math.round(minutes % 60);
    return `${h}h ${m}m`;
}

// POST /api/multi-route (auth required)
router.post('/multi-route', auth, async (req, res) => {
    try {
        const { locations, transports, tourId } = req.body;

        if (!locations || !transports || !tourId || locations.length - 1 !== transports.length) {
            return res.status(400).json({ message: 'Invalid input. Must provide locations, transports, and tourId' });
        }

        let legs = [];
        let totalDistance = 0;
        let totalDuration = 0;

        for (let i = 0; i < locations.length - 1; i++) {
            const from = locations[i];
            const to = locations[i + 1];
            const transport = transports[i];

            let travelInfo = { distance: 0, duration: 0 };

            if (transport === 'flight') {
                const R = 6371;
                const dLat = (to.lat - from.lat) * Math.PI / 180;
                const dLon = (to.lng - from.lng) * Math.PI / 180;
                const a = Math.sin(dLat / 2) ** 2 +
                          Math.cos(from.lat * Math.PI / 180) * Math.cos(to.lat * Math.PI / 180) *
                          Math.sin(dLon / 2) ** 2;
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                const distance = R * c;
                const duration = distance / 800 * 60 * 1.75;
                travelInfo = { distance: Math.round(distance), duration: Math.round(duration) };
            } else {
                const mode = transport === 'bus' ? 'transit' : 'driving';
                const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${from.lat},${from.lng}&destination=${to.lat},${to.lng}&mode=${mode}&key=${GOOGLE_MAPS_API_KEY}`;
                const response = await axios.get(url);
                if (response.data.routes && response.data.routes.length > 0) {
                    const leg = response.data.routes[0].legs[0];
                    travelInfo = {
                        distance: leg.distance.value / 1000,
                        duration: leg.duration.value / 60
                    };
                }
            }

            legs.push({
                from: { name: from.name, coordinates: [from.lat, from.lng] },
                to: { name: to.name, coordinates: [to.lat, to.lng] },
                transport,
                distance: travelInfo.distance,
                duration: travelInfo.duration,
                durationFormatted: formatDuration(travelInfo.duration)
            });

            totalDistance += travelInfo.distance;
            totalDuration += travelInfo.duration;
        }

        const multiRoute = new MultiRoute({
            user: req.user._id,
            tourId,
            legs,
            totalDistance,
            totalDuration
        });

        await multiRoute.save();

        res.json({
            message: 'Route calculated',
            totalDistance,
            totalDuration,
            totalDurationFormatted: formatDuration(totalDuration),
            multiRoute
        });
    } catch (err) {
        console.error(err.response?.data || err.message);
        res.status(500).json({ message: err.message });
    }
});

// GET all routes (no auth required)
router.get('/multi-route', async (req, res) => {
    try {
        const routes = await MultiRoute.find().populate('tourId', 'name');
        res.json({ routes });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET routes by tourId (no auth required)
router.get('/multi-route/tour/:tourId', async (req, res) => {
    try {
        const { tourId } = req.params;
        const routes = await MultiRoute.find({ tourId }).populate('tourId', 'name');
        res.json({ routes });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE a route by ID (auth required)
router.delete('/multi-route/:id', auth, async (req, res) => {
    try {
        const route = await MultiRoute.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        if (!route) return res.status(404).json({ message: 'Route not found' });
        res.json({ message: 'Route deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
