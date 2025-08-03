import React from 'react';
import './Exhibition.css';
import scienceImg from '../Images/science.jpg';
import arttImg from '../Images/artex.jpeg';
import healthImg from '../Images/healthex.jpeg';
import bookImg from '../Images/bookex.jpeg';
import { useNavigate } from 'react-router-dom';

const events = [
  {
    title: "Exhibition",
    description: "Science Exhibition 25 june 2025 at KGHS from 8 am ticket Rs.1500.00 .",
    image: scienceImg,
  },
  {
    title: "Exhibition",
    description: "Art Exhibition 23 june 2025 at KGHS from 8 am ticket Rs.1500.00 .",
    image: arttImg,
  },
  {
    title: "Exhibition",
    description: "Books and novels Exhibition 21 june 2025 at Abc hall from 8 am ticket Rs.1500.00 .",
    image: bookImg,
  },
  {
    title: "Exhibition",
    description:"healthcare Exhibition 22 june 2025 at VGCK from 8 am ticket Rs.1500.00 .",
    image: healthImg,
  },
];

const Exhibition = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/payment');
  };

  return (
    <div className="event-container">
      <h1 className="event-title">Exhibitions</h1>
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
};

export default Exhibition;
