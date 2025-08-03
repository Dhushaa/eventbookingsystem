const express = require('express');
const router = express.Router();
const { registerOrganizer } = require('../controller/eventorgformController');

router.post('/event-organizer', registerOrganizer);

module.exports = router;


