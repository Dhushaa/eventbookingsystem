import React from 'react';
import './Concert.css';
import concertImg from '../Images/concert.jpg';
import concerrtImg from '../Images/concert2.jpeg';
import concerttImg from '../Images/concert3.jpeg';
import concertImmg from '../Images/concert4.jpeg';
import { useNavigate } from 'react-router-dom';

const events = [
  {
    title: "Concerts",
    description: "Naresh Iyer with Shreya ghoshal 22 june 2024 7 pm onwards at abc Staidum kandy ticket Rs.1500.00.",
    image: concerrtImg,
  },
  {
    title: "Concerts",
    description: "AR hahman concert 31 june 2025 7pm at abc stadium kandy ticket Rs.1500.00.",
    image: concerttImg,
  },
  {
    title: "Concerts",
    description: "Gv prakash with saindhavi concert 15 june 2025 7pm at abc stadium kandy ticket Rs.1500.00.",
    image: concertImmg,
  },
  {
    title: "Concerts",
    description: "NRFM team concert 10 june 2025 7pm at abc stadium kandy ticket Rs.1500.00.",
    image: concertImg,
  },
];

const Concert = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    // You can redirect to a booking form or another page
    navigate('/payment'); // You must create this route/component
  };

  return (
    <div className="event-container">
      <h1 className="event-title">Live Concerts</h1>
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
export default Concert;