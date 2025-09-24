// controllers/authController.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/token');

exports.signupUser = async(req, res) => {
    try {
        const {
            patientName,
            fatherName,
            email,
            cnic,
            phone,
            gender,
            bloodGroup,
            age,
            address,
            password
        } = req.body;

        // basic validation
        if (!patientName || !fatherName || !email || !cnic || !phone || !password) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        // check duplicates (email or cnic)
        const exists = await User.findOne({ $or: [{ email }, { cnic }] });
        if (exists) {
            return res.status(400).json({ message: 'Email or CNIC already registered' });
        }

        // hash password
        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(password, salt);

        const user = await User.create({
            patientName,
            fatherName,
            email,
            cnic,
            phone,
            gender,
            bloodGroup,
            age,
            address,
            password: hashed,
        });

        return res.status(201).json({
            _id: user._id,
            patientName: user.patientName,
            email: user.email,
            token: generateToken(user._id)
        });
    } catch (err) {
        console.error('signup error', err);
        return res.status(500).json({ message: 'Server error' });
    }
};

exports.loginUser = async(req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ message: 'Missing email or password' });

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        return res.json({
            _id: user._id,
            patientName: user.patientName,
            email: user.email,
            token: generateToken(user._id)
        });
    } catch (err) {
        console.error('login error', err);
        return res.status(500).json({ message: 'Server error' });
    }
};

// get current user info (protected)
exports.getMe = async(req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });
        return res.json(user);
    } catch (err) {
        return res.status(500).json({ message: 'Server error' });
    }
};