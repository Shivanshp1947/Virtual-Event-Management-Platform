const express = require('express');
const { getAllEvents, createEvent, updateEvent, deleteEvent } = require('../controllers/EventController');
const { jwtAuthMiddleware, isOrganizer } = require('../middleware/JwtAuthMiddleware');
const router = express.Router();

router.get("/", jwtAuthMiddleware,getAllEvents)
router.post("/", jwtAuthMiddleware,isOrganizer,createEvent)
router.put("/:id", jwtAuthMiddleware,isOrganizer,updateEvent)
router.delete("/:id", jwtAuthMiddleware, isOrganizer, deleteEvent)

module.exports = router;