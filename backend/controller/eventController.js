// backend/controllers/eventController.js
const db = require('../db');

exports.getEvents = (req, res) => {
  const query = 'SELECT * FROM eventss';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching events:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
};
