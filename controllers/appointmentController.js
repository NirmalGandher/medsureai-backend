const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

// Create appointment (patient booking) — now expects email from patient
exports.createAppointment = async(req, res) => {
    try {
        const { patientName, email, age, phone, city, department, gender, message, reportLink } = req.body;
        if (!patientName || !email || !age || !phone || !department || !gender || !message) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const appointment = new Appointment({
            patientName,
            email,
            age,
            phone,
            city,
            department,
            gender,
            message,
            reportLink
        });

        await appointment.save();
        res.status(201).json(appointment);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Get all appointments (populate doctor info)
exports.getAppointments = async(req, res) => {
    try {
        const appointments = await Appointment.find().populate("doctor").sort({ createdAt: -1 });
        res.json(appointments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Assign doctor, set appointment details and send email to patient
exports.assignDoctor = async(req, res) => {
    try {
        const appointmentId = req.params.id;
        const { doctorId, appointmentDate, hospitalName, floor, roomNo, bedNo } = req.body;

        const doctor = await Doctor.findById(doctorId);
        if (!doctor) return res.status(404).json({ error: "Doctor not found" });

        const appointment = await Appointment.findByIdAndUpdate(
            appointmentId, {
                doctor: doctorId,
                appointmentDate,
                hospitalName,
                floor,
                roomNo,
                bedNo,
                status: "Confirmed"
            }, { new: true }
        ).populate("doctor");

        if (!appointment) return res.status(404).json({ error: "Appointment not found" });

        // Send confirmation email if patient email exists
        if (appointment.email) {
            const mailOptions = {
                from: process.env.EMAIL_FROM || process.env.SMTP_USER,
                to: appointment.email,
                subject: "Appointment Confirmed — MedsureAI",
                html: `
          <h3>Dear ${appointment.patientName},</h3>
          <p>Your appointment has been <b>confirmed</b> with <b>Dr. ${doctor.name}</b>.</p>
          <p><b>Date & Time:</b> ${appointmentDate ? new Date(appointmentDate).toLocaleString() : 'TBD'}</p>
          <p><b>Hospital:</b> ${hospitalName || 'TBD'}</p>
          <p><b>Floor:</b> ${floor || '-' } | <b>Room:</b> ${roomNo || '-'} | <b>Bed:</b> ${bedNo || '-'}</p>
          <p><b>Department:</b> ${appointment.department || '-'}</p>
          <p>If you need to reschedule or cancel, please contact us.</p>
          <br/>
          <p>Regards,<br/>MedsureAI Team</p>
        `
            };

            try {
                await transporter.sendMail(mailOptions);
            } catch (mailErr) {
                // Log mail error but still return success for assignment
                console.error("Email send error:", mailErr);
            }
        }

        res.json({ message: "Doctor assigned and patient notified (if email present)", appointment });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};