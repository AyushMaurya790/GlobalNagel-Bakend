const mongoose = require('mongoose');

const continentSchema = new mongoose.Schema({
    name: { type: String, required: true }
}, { _id: true });

const groupTourSchema = new mongoose.Schema({
    dashboardImage: { type: String, required: true },
    heading: { type: String, required: true },
    subheading: { type: String, required: true },
    continents: [continentSchema]
}, { timestamps: true });

module.exports = mongoose.model('GroupTour', groupTourSchema);
