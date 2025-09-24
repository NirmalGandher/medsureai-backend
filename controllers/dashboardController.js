const Appointment = require("../models/Appointment");

// @desc    Get Dashboard Stats
// @route   GET /api/dashboard
// @access  Public (you can secure it later with auth)
const getDashboardStats = async(req, res) => {
    try {
        const totalAppointments = await Appointment.countDocuments();

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);

        const todayAppointments = await Appointment.countDocuments({
            createdAt: { $gte: today, $lt: tomorrow },
        });

        // Unique patients count
        const patients = await Appointment.distinct("patientName");
        const totalPatients = patients.length;

        res.json({
            totalPatients,
            todayAppointments,
            totalAppointments,
        });
    } catch (err) {
        console.error("Dashboard Error:", err);
        res.status(500).json({ message: "Server Error" });
    }
};

module.exports = { getDashboardStats };