const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: true },
    title: { type: String, required: true },
    description: String,
    images: [String],
    highlights: [String] // Optional highlights array
}, { timestamps: true });

module.exports = mongoose.model('Experience', experienceSchema);
