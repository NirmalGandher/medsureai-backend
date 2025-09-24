const About = require('../models/About');

// Get all team members
const getAllTeamMembers = async(req, res) => {
    try {
        const team = await About.find();
        res.status(200).json(team);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

// Add a new team member
const addTeamMember = async(req, res) => {
    try {
        const newMember = new About(req.body);
        await newMember.save();
        res.status(201).json(newMember);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

// Update a team member
const updateTeamMember = async(req, res) => {
    try {
        const member = await About.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(member);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

// Delete a team member
const deleteTeamMember = async(req, res) => {
    try {
        await About.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Team member deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

module.exports = { getAllTeamMembers, addTeamMember, updateTeamMember, deleteTeamMember };