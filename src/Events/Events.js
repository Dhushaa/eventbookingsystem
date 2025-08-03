import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Events() {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/events')
      .then(res => setEvents(res.data))
      .catch(() => setEvents([]));
  }, []);

  const handleBookNow = (event) => {
    navigate('/payment', { state: { event } });
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#F5F7FA', minHeight: '100vh' }}>
      <h2 style={{ color: '#2C3E50', marginBottom: '20px' }}>Upcoming Events</h2>

      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <thead style={{ backgroundColor: '#4A90E2', color: '#fff' }}>
          <tr>
            <th style={headerCellStyle}>Event Name</th>
            <th style={headerCellStyle}>Type</th>
            <th style={headerCellStyle}>Location</th>
            <th style={headerCellStyle}>Date</th>
            <th style={headerCellStyle}>Time</th>
            <th style={headerCellStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={bodyCellStyle}>{event.event_name}</td>
              <td style={bodyCellStyle}>{event.event_type}</td>
              <td style={bodyCellStyle}>{event.location}</td>
              <td style={bodyCellStyle}>{event.event_date}</td>
              <td style={bodyCellStyle}>{event.event_time}</td>
              <td style={bodyCellStyle}>
                <button
                  onClick={() => handleBookNow(event)}
                  style={{
                    backgroundColor: '#50E3C2',
                    color: '#2C3E50',
                    border: 'none',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Book Now
                </button>
              </td>
            </tr>
          ))}
          {events.length === 0 && (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center', padding: '20px', color: '#888' }}>
                No events found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const headerCellStyle = {
  padding: '12px',
  textAlign: 'left',
  fontWeight: 'bold'
};

const bodyCellStyle = {
  padding: '12px',
  color: '#2C3E50',
  backgroundColor: '#fff'
};

export default Events;
