const mongoose = require('mongoose');

const groupTourContentSchema = new mongoose.Schema({
    dashboardImage: String,
    heading: String,
    subheading: String,
    continents: [
        {
            name: String,
            _id: mongoose.Schema.Types.ObjectId
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model('GroupTourContent', groupTourContentSchema);
