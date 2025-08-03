const express = require('express');
const router = express.Router();

// FIX: Ensure correct relative path
const eventController = require('../controller/eventController');

router.get('/events', eventController.getEvents);

module.exports = router;
