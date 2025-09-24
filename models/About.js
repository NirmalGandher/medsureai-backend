const mongoose = require('mongoose');

const aboutSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    description: { type: String },
    img: { type: String } // URL or Base64
});

module.exports = mongoose.model('About', aboutSchema);