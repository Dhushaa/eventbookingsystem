const db = require("../db");
xports.getReceipt = (req, res) => {
  const last4 = req.params.cardLast4;

  const sql = "SELECT * FROM payment WHERE Card_number = ? ORDER BY id DESC LIMIT 1";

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
