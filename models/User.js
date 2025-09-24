// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    patientName: { type: String, required: true },
    fatherName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    cnic: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    gender: { type: String },
    bloodGroup: { type: String },
    age: { type: Number },
    address: { type: String },
    password: { type: String, required: true }, // hashed
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);