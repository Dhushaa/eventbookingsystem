import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      <div className="left-section">
        <h1>About EventPlace</h1>
        <p>
          <strong>EventPlace</strong> is a platform that brings event organizers and attendees together. Whether it's concerts, workshops, conferences, or exhibitions — we make event management and ticketing simple.
        </p>
        <p>
          Event organizers can easily register and list their events, while users can browse, book, and attend events effortlessly.
        </p>

        <div className="mission">
          <h2>Our Mission</h2>
          <p>
            To simplify the way people organize and attend events by offering a seamless digital experience for both organizers and attendees.
          </p>
          <h2>Address</h2>
          <p>
            Colombo 11, Srilanka
          </p>
        </div>
      </div>

      <div className="right-section">
        <div className="contact-section">
          <h2>Contact Us</h2>
          <p>If you have questions, suggestions, or need support, feel free to reach out!</p>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" required autoComplete="name" />
            <input type="email" placeholder="Your Email" required autoComplete="email" />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <div className="button-group">
              <button type="submit">Send Message</button>
              <button type="reset" className="reset">Reset</button>
            </div>
          </form>
        </div>

        <div className="social-links">
          <h2>Follow Us</h2>
          <ul>
            <li>
              <a href="https://www.instagram.com/eventplace" target="_blank" rel="noopener noreferrer">Instagram</a>
            </li>
            <li>
              <a href="mailto:support@eventplace.com">Email</a>
            </li>
            <li>
              <a href="https://www.facebook.com/eventplace" target="_blank" rel="noopener noreferrer">Facebook</a>
            </li>
            <li>
              <a href="https://twitter.com/eventplace" target="_blank" rel="noopener noreferrer">Twitter</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
