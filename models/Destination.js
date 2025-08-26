const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
    country: { type: mongoose.Schema.Types.ObjectId, ref: 'Country', required: true },
    title: String,
    description: String,
    images: [String]
});

module.exports = mongoose.model('Destination', destinationSchema);
