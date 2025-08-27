const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    title: { type: String, required: true }, // e.g. "Flight Tickets – International & Domestic"
    description: { type: String, required: true } // e.g. "Best fare options..."
});

const ourStorySchema = new mongoose.Schema({
    heading: { type: String, default: "Our Key Services" },
    services: [serviceSchema]
}, { timestamps: true });

module.exports = mongoose.model('OurStory', ourStorySchema);
