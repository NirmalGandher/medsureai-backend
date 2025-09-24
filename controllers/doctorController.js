const Doctor = require("../models/Doctor");

// ✅ Get all doctors
exports.getDoctors = async(req, res) => {
    try {
        const doctors = await Doctor.find().sort({ createdAt: -1 });
        res.json(doctors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ✅ Add new doctor
exports.addDoctor = async(req, res) => {
    try {
        const doctor = new Doctor(req.body);
        await doctor.save();
        res.status(201).json(doctor);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// ✅ Update doctor
exports.updateDoctor = async(req, res) => {
    try {
        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            req.body, { new: true, runValidators: true }
        );
        if (!doctor) return res.status(404).json({ error: "Doctor not found" });
        res.json(doctor);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// ✅ Delete doctor
exports.deleteDoctor = async(req, res) => {
    try {
        const doctor = await Doctor.findByIdAndDelete(req.params.id);
        if (!doctor) return res.status(404).json({ error: "Doctor not found" });
        res.json({ message: "Doctor deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};