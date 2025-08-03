const db = require('../db');

function getAllUsers(req, res) {
  const sql = 'SELECT ID, Username, Email FROM signupp';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching users:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
}

function getAllEvents(req, res) {
  const sql = 'SELECT ID, Event_name, Event_type, Location, Date, Time FROM eventss';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching events:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
}

function getAllReviews(req, res) {
  const sql = 'SELECT id, email, username, message FROM reviews';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching reviews:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
}

// Export all functions together
module.exports = {
  getAllUsers,
  getAllEvents,
  getAllReviews,
};
