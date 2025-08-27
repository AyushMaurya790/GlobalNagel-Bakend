const mongoose = require('mongoose');

const groupTourTripSchema = new mongoose.Schema({
    continentId: { type: mongoose.Schema.Types.ObjectId, ref: 'GroupTourContent', required: true },
    tripImage: { type: String, required: true },
    heading: { type: String, required: true },
    subheading: { type: String, required: true },
    totalDays: { type: Number, required: true },
    totalCountries: { type: Number, required: true },
    totalCities: { type: Number, required: true },
    departureMonths: [{ type: String, required: true }],
    costPerPerson: { type: Number, required: true }
}, { timestamps: true });

// ✅ This registers the model
module.exports = mongoose.model('GroupTourTrip', groupTourTripSchema);
