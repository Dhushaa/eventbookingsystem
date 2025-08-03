const db = require('../db'); // ✅ Make sure this path is correct!

exports.addEvent = (req, res) => {
  const { eventName, eventType, date, time, location } = req.body;

  console.log('Received Data:', req.body); // Log input

  const sql = 'INSERT INTO eventss (event_name, event_type, event_date, event_time, location) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [eventName, eventType, date, time, location], (err, result) => {
    if (err) {
      console.error('Error inserting event:', err); // Detailed error
      return res.status(500).json({ message: 'Database error' });
    }
    console.log('Insert Success:', result); // Log success
    return res.status(200).json({ message: 'Event added successfully' });
  });
};
