import React from 'react';
import './Sports.css';
import sportImg from '../Images/sport1.jpeg';
import sporttImg from '../Images/sport2.jpeg';
import sportttImg from '../Images/sport3.jpeg';
import sporttttImg from '../Images/sport4.jpeg';
import { useNavigate } from 'react-router-dom';

const events = [
  {
    title: "Sports",
    description: "Football match 30 june 2025 at Alivihara stadium from 10 am ticket Rs. 1500.00 .",
    image: sportImg,
  },
  {
   title: "Sports",
    description: "Hockey match 25 june 2025 at kegalle public ground from 10 am ticket Rs. 1500.00 .",
    image: sporttImg,
  },
  {
    title: "Sports",
    description: "Bascket ball 18 june 2025 at Asgiriya stadium from 10 am ticket Rs. 1500.00 .",
    image: sportttImg,
  },
  {
    title: "Sports",
    description: "Badminton 15 june 2025 at Kandy public ground from 10 am. ticket Rs.1500.00 .",
    image: sporttttImg,
  },
];

const Sports = () => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    // You can redirect to a booking form or another page
    navigate('/payment'); // You must create this route/component
  };

  return (
    <div className="event-container">
      <h1 className="event-title">Sports</h1>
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
export default Sports;