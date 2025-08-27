const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
    name: { type: String, required: true },
    image: { type: String }, // locally uploaded
    durationDays: { type: Number, required: true },
    countries: { type: Number, required: true },
    cities: { type: Number, required: true },
    departureMonths: [{ type: String }],
    pricePerPerson: { type: Number, required: true }
});

const groupPackageSchema = new mongoose.Schema({
    region: { type: String, required: true },
    dashboardImage: { type: String },
    heading: { type: String },
    packages: [packageSchema]
}, { timestamps: true });

module.exports = mongoose.model('GroupPackage', groupPackageSchema);
