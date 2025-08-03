import React from 'react';
import './Workshop.css';
import worImg from '../Images/w1.jpeg';
import worrImg from '../Images/w2.jpeg';
import worrrImg from '../Images/w3.jpeg';
import worrrrImg from '../Images/w4.jpeg';
import { useNavigate } from 'react-router-dom';

const events = [
  {
    title: "Workshop",
    description: "Web development workshop at Sliate on 23 june 2025 from 10 am ticket Rs.1500.00 .",
    image: worImg,
  },
  {
    title: "Workshop",
    description: "Professional world at Sliate on 22 june 2025 from 10 am ticket Rs.1500.00.",
    image: worrImg,
  },
  {
    title: "Workshop",
    description: "Helthcare workshop at UOP on 27 june 2025 from 10 am ticket Rs.1500.00.",
    image: worrrImg,
  },
  {
    title: "Workshop",
    description: "Socialogy workshop at UOJ on 29 june 2025 from 10 am ticket Rs.1500.00.",
    image: worrrrImg,
  },
];

const Workshop = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    // You can redirect to a booking form or another page
    navigate('/payment'); // You must create this route/component
  };

  return (
    <div className="event-container">
      <h1 className="event-title">Live Workshops</h1>
      <div className="event-grid">
        {events.map((event, index) => (
          <div className="event-card" key={index}>
            <img src={event.image} alt={event.title} className="event-image" />
            <div className="event-content">
              <h2>{event.title}</h2>
              <p>{event.description}</p>
              <button className="book-button" onClick={handleBookNow}>
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Workshop;