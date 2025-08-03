const db = require('../db');

const loginUser = (req, res) => {
  const { username, password } = req.body;

  const query = 'SELECT * FROM signupp WHERE Username = ? AND Password = ?';

  db.query(query, [username, password], (err, result) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (result.length > 0) {
      res.json({ success: true });
    } else {
      res.status(401).json({ error: 'Invalid username or password' });
    }
  });
};

module.exports = { loginUser };
