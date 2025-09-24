const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
    patientName: { type: String, required: true },
    email: { type: String, required: true }, // <-- added email
    age: { type: Number, required: true },
    phone: { type: String, required: true },
    city: { type: String },
    department: { type: String, required: true },
    gender: { type: String, required: true },
    message: { type: String, required: true },
    reportLink: { type: String }, // report link

    // Assignment fields
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" }, // ref doctor
    appointmentDate: { type: Date },
    hospitalName: { type: String },
    floor: { type: String },
    roomNo: { type: String },
    bedNo: { type: String },
    status: { type: String, enum: ["Pending", "Confirmed", "Cancelled"], default: "Pending" },

    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Appointment", appointmentSchema);