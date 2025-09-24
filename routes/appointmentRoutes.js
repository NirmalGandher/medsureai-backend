const express = require("express");
const router = express.Router();
const { createAppointment, getAppointments, assignDoctor } = require("../controllers/appointmentController");

// create (patient booking)
router.post("/", createAppointment);

// get all
router.get("/", getAppointments);

// assign doctor (admin)
router.put("/:id/assign", assignDoctor);

module.exports = router;