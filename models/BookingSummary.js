const mongoose = require('mongoose');

const bookingSummarySchema = new mongoose.Schema({
    tour: { type: mongoose.Schema.Types.ObjectId, ref: 'Tour', required: true },
    departureCity: { type: String, required: true },
    departureDate: { type: Date, required: true },
    category: { type: String, enum: ['Standard', 'Deluxe', 'Premium'], default: 'Standard' },
    packagePrice: { type: Number, required: true },
    perPerson: { type: Boolean, default: true },
    cancellationPolicy: String,
    enquiryNumber: String
}, { timestamps: true });

module.exports = mongoose.model('BookingSummary', bookingSummarySchema);
    