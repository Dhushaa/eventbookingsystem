const express = require('express');
const router = express.Router();
const signupController = require('../controller/signupController');

router.post('/signup', signupController.registerUser);

module.exports = router;