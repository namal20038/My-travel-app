const mongoose = require('mongoose');

const attractionSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: String,
    distance: Number,
    openingHours: String,
    entryFee: String,
    imageUrl: String
});

module.exports = mongoose.model('Attraction', attractionSchema);