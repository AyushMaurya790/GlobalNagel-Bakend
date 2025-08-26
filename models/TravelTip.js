const mongoose = require('mongoose');

const travelTipSchema = new mongoose.Schema({
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: true },
    tip: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('TravelTip', travelTipSchema);
