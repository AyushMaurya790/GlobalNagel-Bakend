const mongoose = require('mongoose');

// Sub-schema for each leg of the route
const travelLegSchema = new mongoose.Schema({
    from: { 
        name: { type: String, required: true },
        coordinates: { type: [Number], required: true } // [lat, lng]
    },
    to: { 
        name: { type: String, required: true },
        coordinates: { type: [Number], required: true } 
    },
    transport: { type: String, enum: ['flight','bus','train','car'], required: true },
    distance: { type: Number, required: true }, // in km
    duration: { type: Number, required: true }  // in minutes
}, { _id: true });

// Main schema
const MultiRouteSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    tourId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tour', required: true },
    legs: [travelLegSchema],
    totalDistance: { type: Number, required: true },
    totalDuration: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('MultiRoute', MultiRouteSchema);
