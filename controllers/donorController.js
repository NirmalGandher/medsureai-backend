const Donor = require("../models/Donor");

// Get all donors
exports.getDonors = async(req, res) => {
    try {
        const donors = await Donor.find();
        res.json(donors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get single donor
exports.getDonor = async(req, res) => {
    try {
        const donor = await Donor.findById(req.params.id);
        res.json(donor);
    } catch (err) {
        res.status(404).json({ error: "Donor not found" });
    }
};

// Add donor
exports.addDonor = async(req, res) => {
    try {
        const donor = new Donor(req.body);
        await donor.save();
        res.status(201).json(donor);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Update donor
exports.updateDonor = async(req, res) => {
    try {
        const donor = await Donor.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(donor);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Delete donor
exports.deleteDonor = async(req, res) => {
    try {
        await Donor.findByIdAndDelete(req.params.id);
        res.json({ message: "Donor deleted" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};