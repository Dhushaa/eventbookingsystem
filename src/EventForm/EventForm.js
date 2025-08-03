import React, { useState } from 'react';
import './EventForm.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function EventForm() {
  const [formData, setFormData] = useState({
    eventName: '',
    eventType: '',
    tickets: '',
    date: '',
    time: '',
    location: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/event-register', formData);
      alert("Event registered successfully!");
      handleReset();
      navigate('/payment'); // Navigate to payment page on success
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to register event.');
    }
  };

  const handleReset = () => {
    setFormData({
      eventName: '',
      eventType: '',
      tickets: '',
      date: '',
      time: '',
      location: ''
    });
  };

  return (
    <div className="event-form-container">
      <h2>Register Your Event</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="eventName"
          placeholder="Event Name"
          value={formData.eventName}
          onChange={handleChange}
          required
        />

        <select
          name="eventType"
          value={formData.eventType}
          onChange={handleChange}
          required
        >
          <option value="">Select Event Type</option>
          <option value="Exhibition">Exhibition</option>
          <option value="Concert">Concert</option>
          <option value="Sports">Sports</option>
          <option value="Workshops">Workshops</option>
        </select>

        <input
          type="number"
          name="tickets"
          placeholder="Expected tickets/seats"
          value={formData.tickets}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="location"
          placeholder="Event Location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <div className="buttons">
          <button type="submit">Submit</button>
          <button type="button" onClick={handleReset}>Reset</button>
        </div>
      </form>
    </div>
  );
}

export default EventForm;
