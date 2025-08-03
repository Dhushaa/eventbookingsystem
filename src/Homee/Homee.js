import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import backroundImg from '../Images/backroundd.jpeg';
import scienceImg from '../Images/science.jpg';
import concertImg from '../Images/concert.jpg';
import workImg from '../Images/work.jpg';
import sportsImg from '../Images/sports.jpg';
import { FaFacebookF, FaTwitter, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

export default function Homee() {
  const marqueeRef = useRef(null);
  const navigate = useNavigate();
  const primaryColor = '#4A90E2';
  const secondaryColor = '#50E3C2';

  useEffect(() => {
    const marquee = marqueeRef.current;
    let animation;

    const scroll = () => {
      marquee.scrollLeft += 1;
      if (marquee.scrollLeft >= marquee.scrollWidth - marquee.clientWidth) {
        marquee.scrollLeft = 0;
      }
      animation = requestAnimationFrame(scroll);
    };

    animation = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animation);
  }, []);

  const styles = {
    text: '#2C3E50',
    primary: '#4A90E2',
    secondary: '#50E3C2',
    background: '#F5F7FA',
  };

  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        backgroundColor: styles.background,
        minHeight: '100vh',
        color: styles.text,
      }}
    >
      {/* Welcome + Image */}
      <div style={{ display: 'flex', padding: '50px 30px' }}>
        <div style={{ flex: 1, paddingRight: '30px' }}>
          <h1 style={{ fontSize: '40px', color: styles.text, marginBottom: '20px' }}>
            Welcome to EventPlace!
          </h1>
          <p
            style={{
              fontSize: '18px',
              color: styles.text,
              marginBottom: '30px',
              fontFamily: 'serif',
            }}
          >
            "Welcome to your ultimate event journey – easy booking, trusted organizers, and unforgettable experiences!"
            <br />
            "Where your memories take shape – Simple & Smart event planning starts here!  Discover events that match your vibe, from concerts to workshops. Let's turn moments into lifelong memories – all in just a few clicks!"
          </p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <Link to="/signupp">
              <button
                style={{
                  padding: '12px 24px',
                  backgroundColor: styles.primary,
                  color: 'white',
                  border: 'none',
                  borderRadius: '25px',
                  fontSize: '16px',
                  cursor: 'pointer',
                }}
              >
                Get Started
              </button>
            </Link>
            <Link to="/event">
              <button
                style={{
                  padding: '12px 24px',
                  backgroundColor: styles.secondary,
                  color: styles.text,
                  border: 'none',
                  borderRadius: '25px',
                  fontSize: '16px',
                  cursor: 'pointer',
                }}
              >
                View Events
              </button>
            </Link>
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <img
            src={backroundImg}
            alt="Event"
            style={{
              width: '100%',
              height: '300px',
              objectFit: 'cover',
              borderRadius: '20px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
            }}
          />
        </div>
      </div>

      {/* Upcoming Events */}
      <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#FFFFFF' }}>
        <h2 style={{ fontSize: '28px', color: styles.text, marginBottom: '20px' }}>Upcoming Events</h2>
        <div
          ref={marqueeRef}
          style={{
            display: 'flex',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            scrollBehavior: 'smooth',
            gap: '20px',
          }}
        >
          {[
            { name: 'Art Exhibition', image: scienceImg, description: '22 june.' },
            { name: 'Football Match', image: sportsImg, description: '22 june.' },
            { name: 'Science Exhibition', image: scienceImg, description: '30 june.' },
            { name: 'Web Dev Workshop', image: workImg, description: '19 june.' },
            { name: 'Harris Jayaraj Concert', image: concertImg, description: '20 june.' },
          ].map((event, idx) => (
            <div
              key={idx}
              style={{
                display: 'inline-block',
                minWidth: '220px',
                backgroundColor: '#ffffff',
                padding: '20px',
                borderRadius: '15px',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                textAlign: 'center',
                color: styles.text,
              }}
            >
              <img
                src={event.image}
                alt={event.name}
                style={{
                  width: '100%',
                  height: '120px',
                  objectFit: 'cover',
                  borderRadius: '10px',
                  marginBottom: '10px',
                }}
              />
              <h4 style={{ color: styles.primary, fontSize: '18px', marginBottom: '8px' }}>{event.name}</h4>
              <p style={{ fontSize: '14px' }}>{event.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* User Reviews */}
      <div style={{ marginTop: '40px', padding: '30px', backgroundColor: '#ffffff' }}>
        <h2 style={{ fontSize: '28px', color: styles.text, marginBottom: '20px' }}>What Users Say</h2>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {[
            { name: 'Anjali', text: 'Amazing experience! Highly recommended.', rating: 5 },
            { name: 'Ravi', text: 'Easy booking process and great support.', rating: 4 },
            { name: 'Sara', text: 'Loved the event coordination!', rating: 4 },
          ].map((review, idx) => (
            <div
              key={idx}
              style={{
                flex: '1 1 30%',
                backgroundColor: '#ffffff',
                padding: '20px',
                borderRadius: '15px',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                color: styles.text,
              }}
            >
              <h4 style={{ color: styles.primary, marginBottom: '10px' }}>{review.name}</h4>
              <p>"{review.text}"</p>
              <div style={{ marginTop: '10px' }}>
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <span
                    key={starIdx}
                    style={{
                      color: starIdx < review.rating ? '#FFD700' : '#ccc',
                      fontSize: '20px',
                    }}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ backgroundColor: '#111', color: '#fff', padding: '50px 30px', marginTop: '80px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '30px' }}>
          <div style={{ flex: '1 1 250px' }}>
            <h3 style={{ color: secondaryColor, marginBottom: '15px' }}>EventPlace</h3>
            <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
              EventPlace is your go-to platform for discovering, exploring, and booking amazing events in art,
              science, music, and technology. Stay connected and inspired by what’s happening around you.
            </p>
          </div>
          <div style={{ flex: '1 1 200px' }}>
            <h4 style={{ marginBottom: '15px', color: primaryColor }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', lineHeight: '2' }}>
              <li><Link to="/homee" style={{ color: '#fff', textDecoration: 'none' }}>🏠 Home</Link></li>
              <li><Link to="/event" style={{ color: '#fff', textDecoration: 'none' }}>🎉 Events</Link></li>
              <li><Link to="/signupp" style={{ color: '#fff', textDecoration: 'none' }}>📝 Signup</Link></li>
              <li><Link to="/loginn" style={{ color: '#fff', textDecoration: 'none' }}>🔐 Login</Link></li>
            </ul>
          </div>
          <div style={{ flex: '1 1 250px' }}>
            <h4 style={{ marginBottom: '15px', color: primaryColor }}>Contact Us</h4>
            <p style={{ fontSize: '14px', lineHeight: '2' }}>
              <FaMapMarkerAlt style={{ marginRight: '8px' }} /> Colombo 12, Srilanka<br />
              <FaPhoneAlt style={{ marginRight: '8px' }} /> +94 77994 2128<br />
              <FaEnvelope style={{ marginRight: '8px' }} /> eventplace@gmail.com
            </p>
          </div>
          <div style={{ flex: '1 1 200px' }}>
            <h4 style={{ marginBottom: '15px', color: primaryColor }}>Follow Us</h4>
            <div style={{ display: 'flex', gap: '15px', fontSize: '20px' }}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}><FaFacebookF /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}><FaTwitter /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff' }}><FaInstagram /></a>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', borderTop: '1px solid #444', marginTop: '30px', paddingTop: '20px', fontSize: '13px', color: '#aaa' }}>
          © {new Date().getFullYear()} EventPlace. All rights reserved.
        </div>
      </div>
    </div>
  );
}
