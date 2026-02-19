const express = require('express');
const { jwtAuthMiddleware } = require('../middleware/JwtAuthMiddleware');
const { registerAttendee } = require('../controllers/AttendeeController');

const router = express.Router({ mergeParams: true });

router.post("/register", jwtAuthMiddleware, registerAttendee)

module.exports = router;