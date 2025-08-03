import React, { useState } from 'react';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaTag } from 'react-icons/fa';
import axios from 'axios';

export default function App() {
  const [formData, setFormData] = useState({
    eventName: '',
    eventType: '',
    date: '',
    time: '',
    location: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage('');
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/add-event', formData);
      if (response.status === 200) {
        setMessage('Event added successfully!');
        setFormData({
          eventName: '',
          eventType: '',
          date: '',
          time: '',
          location: '',
        });
      }
    } catch (error) {
      console.error('Error adding event:', error);
      setMessage('Failed to add event.');
    }
  };

  const handleClear = () => {
    setFormData({
      eventName: '',
      eventType: '',
      date: '',
      time: '',
      location: '',
    });
    setMessage('');
  };

  const styles = {
    page: {
      display: 'flex',
      height: '100vh',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#F5F7FA',
      fontFamily: 'Segoe UI, sans-serif',
    },
    container: {
      display: 'flex',
      width: '800px',
      height: '600px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      borderRadius: '10px',
      overflow: 'hidden',
    },
    leftPanel: {
      flex: 1,
      background: 'linear-gradient(135deg, #004dff, #1e90ff)',
      color: 'white',
      padding: '40px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    heading: {
      fontSize: '32px',
      marginBottom: '15px',
      fontWeight: 'bold',
      color: '#fff',
    },
    paragraph: {
      fontSize: '16px',
      marginBottom: '30px',
      color: '#fff',
    },
    signInBtn: {
      marginTop: '10px',
      padding: '10px 30px',
      background: 'linear-gradient(to right, #004dff, #50E3C2)',
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      cursor: 'pointer',
    },
    rightPanel: {
      flex: 1,
      padding: '40px',
      backgroundColor: '#fff',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    inputContainer: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '20px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      backgroundColor: '#fff',
      padding: '10px 12px',
    },
    icon: {
      marginRight: '10px',
      color: '#4A90E2',
    },
    input: {
      border: 'none',
      outline: 'none',
      fontSize: '16px',
      width: '100%',
    },
    select: {
      border: 'none',
      outline: 'none',
      fontSize: '16px',
      width: '100%',
      backgroundColor: 'transparent',
    },
    button: {
      width: '48%',
      padding: '12px',
      backgroundColor: '#4A90E2',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop: '10px',
    },
    clearButton: {
      backgroundColor: '#50E3C2',
    },
    message: {
      marginTop: '15px',
      color: 'green',
      fontWeight: 'bold',
      textAlign: 'center',
    },
    buttonRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '20px',
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Left Panel */}
        <div style={styles.leftPanel}>
          <h1 style={styles.heading}>Add a New Event</h1>
          <p style={styles.paragraph}>
            Fill in the details to create an upcoming event. Choose type, date and more.
          </p>
          <button style={styles.signInBtn}>Learn More</button>
        </div>

        {/* Right Panel */}
        <div style={styles.rightPanel}>
          <div style={styles.inputContainer}>
            <FaTag style={styles.icon} />
            <input
              type="text"
              name="eventName"
              placeholder="Event Name"
              value={formData.eventName}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.inputContainer}>
            <FaTag style={styles.icon} />
            <select
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              style={styles.select}
            >
              <option value="">Select Event Type</option>
              <option value="Concert">Concert</option>
              <option value="Sports">Sports</option>
              <option value="Exhibition">Exhibition</option>
              <option value="Workshop">Workshop</option>
            </select>
          </div>

          <div style={styles.inputContainer}>
            <FaCalendarAlt style={styles.icon} />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.inputContainer}>
            <FaClock style={styles.icon} />
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.inputContainer}>
            <FaMapMarkerAlt style={styles.icon} />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.buttonRow}>
            <button style={styles.button} onClick={handleSubmit}>Add</button>
            <button style={{ ...styles.button, ...styles.clearButton }} onClick={handleClear}>Clear</button>
          </div>

          {message && <p style={styles.message}>{message}</p>}
        </div>
      </div>
    </div>
  );
}
