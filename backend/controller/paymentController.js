const db = require("../db");

// ✅ 1. Handle new payment
exports.processPayment = (req, res) => {
  const { name, card_number, tickets, total_amount } = req.body;

  if (!name || !card_number || !tickets || !total_amount) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = `
    INSERT INTO payment (Name, Card_number, Tickets, Total_amount) 
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, card_number, tickets, total_amount], (err, result) => {
    if (err) {
      console.error("Error inserting payment:", err);
      return res.status(500).json({ message: "Payment failed" });
    }

    res.status(200).json({ message: "Payment successful" });
  });
};

// ✅ 2. Fetch latest receipt by last 4 digits of card
exports.getReceipt = (req, res) => {
  const last4 = req.params.cardLast4;

  const sql = `
    SELECT * FROM payment 
    WHERE Card_number = ? 
    ORDER BY id DESC 
    LIMIT 1
  `;

  db.query(sql, [last4], (err, results) => {
    if (err) {
      console.error("Error fetching receipt:", err);
      return res.status(500).json({ message: "Error fetching receipt" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Receipt not found" });
    }

    res.status(200).json(results[0]);
  });
};
