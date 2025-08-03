const express = require('express');
const router = express.Router();
// In backend/routes/eventformRoute.js
const eventFormController = require('../controller/eventFormController');


router.post('/event-register', eventFormController.registerEvent);

module.exports = router;

