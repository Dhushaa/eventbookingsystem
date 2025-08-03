const db = require('../db');

exports.registerOrganizer = (req, res) => {
  console.log('Received:', req.body);

  const { name, email, contact, address } = req.body;

  const query = 'INSERT INTO eventform (organizer_name, organizer_email, organizer_contact, organizer_address) VALUES (?, ?, ?, ?)';
  db.query(query, [name, email, contact, address], (err, result) => {
    if (err) {
      console.error('Error saving organizer:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    console.log('Insert success!');
    // Just send success response, no navigation here
    res.status(200).json({ message: 'Organizer registered successfully' });
  });
};
