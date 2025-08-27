const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
    url: { type: String, required: true },
    heading: { type: String, required: true },
    subheading: { type: String, required: true }
});

const luxuryOptionSchema = new mongoose.Schema({
    city: { type: String, required: true },
    dashboardImage: { type: String, required: true },
    heading: { type: String, required: true },
    subheading: { type: String, required: true },
    signatureExperiences: [imageSchema], // 5 images
    luxuryResorts: [imageSchema]         // 5 images
}, { timestamps: true });

module.exports = mongoose.model('LuxuryOption', luxuryOptionSchema);
