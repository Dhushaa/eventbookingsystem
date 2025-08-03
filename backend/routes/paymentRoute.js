const express = require("express");
const router = express.Router();
const paymentController = require("../controller/paymentController");

// ✅ Payment submission
router.post("/payment", paymentController.processPayment);

// ✅ Get receipt by card last 4
router.get("/payment/:cardLast4", paymentController.getReceipt);

module.exports = router;
