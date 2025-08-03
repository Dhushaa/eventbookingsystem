import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './Event.css';
import scienceImg from '../Images/science.jpg';
import concertImg from '../Images/concert.jpg';
import workImg from '../Images/work.jpg';
import sportsImg from '../Images/sports.jpg';

const events = [
  {
    title: "Concerts",
    description: "Enjoy live music events and performances.",
    image: concertImg,
    path: "/concert", // Add path for navigation
  },
  {
    title: "Sports",
    description: "Get into the action with live sports events.",
    image: sportsImg,
     path: "/sports",
  },
  {
    title: "Exhibitions",
    description: "Explore art, science, and tech exhibitions.",
    image: scienceImg,
    path: "/exhibition", 
  },
  {
    title: "Workshops",
    description: "Join hands-on learning sessions and skill-building workshops.",
    image: workImg,
     path: "/workshop", 
  },
];

const Event = () => {
  const navigate = useNavigate(); // Get navigation function

  const handleCardClick = (event) => {
    if (event.path) {
      navigate(event.path);
    }
  };

  return (
    <div className="event-container">
      <h1 className="event-title">Explore Our Event Categories</h1>
      <div className="event-grid">
        {events.map((event, index) => (
          <div
            className="event-card"
            key={index}
            onClick={() => handleCardClick(event)}
            style={{ cursor: event.path ? 'pointer' : 'default' }}
          >
            <img src={event.image} alt={event.title} className="event-image" />
            <div className="event-content">
              <h2>{event.title}</h2>
              <p>{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Event;
