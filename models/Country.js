const mongoose = require('mongoose');

const countrySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    continent: { type: mongoose.Schema.Types.ObjectId, ref: 'Continent', required: true },
    capital: String,
    currency: String,
    visa: String,
    timezone: String,
    info: String
});

module.exports = mongoose.model('Country', countrySchema);
