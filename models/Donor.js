const mongoose = require("mongoose");

const donorSchema = new mongoose.Schema({
    role: { type: String, required: true },
    name: { type: String, required: true },
    part: { type: String, required: true },
    location: { type: String, required: true },
    contact: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Donor", donorSchema);