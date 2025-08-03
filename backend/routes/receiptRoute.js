const express = require('express');
const router = express.Router();
const receiptController = require('../controller/receiptController');

router.get("/payment/:cardLast4", receiptController.getReceipt);


module.exports = router;
