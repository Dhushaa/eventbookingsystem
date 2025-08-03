const express = require('express');
const router = express.Router();
const adminController = require('../controller/adminController');
console.log('adminController:', adminController);
console.log('getAllUsers:', typeof adminController.getAllUsers);
console.log('getAllEvents:', typeof adminController.getAllEvents);
console.log('getAllReviews:', typeof adminController.getAllReviews);

 // ✅ This is correct


// Routes
router.get('/users', adminController.getAllUsers);
router.get('/events', adminController.getAllEvents);
router.get('/reviews', adminController.getAllReviews); // Optional

module.exports = router;
