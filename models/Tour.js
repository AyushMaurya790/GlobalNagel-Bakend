const mongoose = require('mongoose');

const itineraryDaySchema = new mongoose.Schema({
    day: Number,
    date: Date,
    description: String
});

const tourSchema = new mongoose.Schema({
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: true },
    title: { type: String, required: true },
    duration: String, // e.g., "10 Days / 9 Nights"
    countries: Number,
    cities: Number,
    itinerary: [itineraryDaySchema],
    inclusions: [String],
    highlights: [String],
    departureCities: [String],
    departureDates: [Date],
    packagePrice: Number,
    category: { type: String, enum: ['Standard','Deluxe','Premium'], default: 'Standard' },
    dashboardImage: String, // URL/path to uploaded image
    terms: String,
    gst: String,
    tcs: String
}, { timestamps: true });

module.exports = mongoose.model('Tour', tourSchema);
