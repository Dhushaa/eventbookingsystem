// routes/addRoute.js
const express = require('express');
const router = express.Router();
const addController = require('../controller/addController');

router.post('/add-event', addController.addEvent);

module.exports = router;
