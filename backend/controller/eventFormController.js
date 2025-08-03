const db = require('../db'); // your DB connection file

exports.registerEvent = (req, res) => {
  const {
    eventName,
    eventType,
    tickets,
    date,
    time,
    location
  } = req.body;

  const query = `
    INSERT INTO eventbookform
    (event_name, event_type, tickets, date, time, location)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [eventName, eventType, tickets, date, time, location],
    (err, result) => {
      if (err) {
        console.error('DB insert error:', err);
        return res.status(500).json({ message: 'Database error' });
      }
      res.status(200).json({ message: 'Event registered successfully' });
    }
  );
};
