const mongoose = require('mongoose');

const EnquirySchema = new mongoose.Schema({
    name: { type: String, required: true }, // user name
    email: { type: String, required: true },
    phone: { type: String, required: true },
    continentId: { type: mongoose.Schema.Types.ObjectId, ref: 'GroupTourContent', required: true },
    packageId: { type: mongoose.Schema.Types.ObjectId, ref: 'GroupTourTrip', required: true },
    amount: { type: Number, required: true },
    totalPersons: { type: Number, required: true },
    departureMonth: [{ type: String, required: true }], // multiple months allowed
    message: { type: String } // optional
}, { timestamps: true });

module.exports = mongoose.model('Enquiry', EnquirySchema);
