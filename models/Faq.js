const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
    destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination', required: true },
    question: { type: String, required: true },
    answer: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Faq', faqSchema);
