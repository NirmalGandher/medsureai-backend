const express = require('express');
const router = express.Router();
const {
    getAllTeamMembers,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember
} = require('../controllers/aboutController');

// API Routes
router.get('/', getAllTeamMembers);
router.post('/', addTeamMember);
router.put('/:id', updateTeamMember);
router.delete('/:id', deleteTeamMember);

module.exports = router;