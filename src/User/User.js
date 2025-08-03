import React from 'react';
import { Link, useNavigate, useLocation, useMatch } from 'react-router-dom';
import evImg from '../Images/ev.jpeg';

export default function User() {
  const navigate = useNavigate();
  const location = useLocation();

  const username = location.state?.username || localStorage.getItem('username') || 'User';

  const styles = {
    text: '#2C3E50',
    primary: '#4A90E2',
    secondary: '#50E3C2',
    background: '#F5F7FA',
  };

  const sidebarItemStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 0',
    color: 'white',
    cursor: 'pointer',
    fontWeight: '500',
    borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
  };

  const iconStyle = { marginRight: '10px', fontSize: '18px' };

  const handleLogout = () => {
    localStorage.removeItem('username');
    navigate('/homee');
  };

  const isReviewPage = useMatch('/review');
  const isAboutPage = useMatch('/abouts');

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: styles.background,
      color: styles.text,
    }}>
      {/* Sidebar */}
      <div style={{
        width: '250px',
        backgroundColor: styles.secondary,
        padding: '30px 20px',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <h2 style={{ marginBottom: '40px' }}>👤 {username}</h2>

        <Link to="/user" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={sidebarItemStyle}>
            <span style={iconStyle}>📊</span> Dashboard
          </div>
        </Link>

        <Link to="/events" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={sidebarItemStyle}>
            <span style={iconStyle}>🎉</span> View Events
          </div>
        </Link>

        <div style={sidebarItemStyle}>
          <span style={iconStyle}>🎟️</span> Book Ticket
        </div>

        <Link to="/review" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={sidebarItemStyle}>
            <span style={iconStyle}>📝</span> Review
          </div>
        </Link>

        <Link to="/abouts" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={sidebarItemStyle}>
            <span style={iconStyle}>📘</span> About Us
          </div>
        </Link>

        <div
          style={{
            ...sidebarItemStyle,
            backgroundColor: styles.primary,
            borderRadius: '8px',
            marginTop: '50px',
            padding: '12px',
            justifyContent: 'center',
          }}
          onClick={handleLogout}
        >
          <span style={iconStyle}>🚪</span> Logout
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        {isReviewPage ? (
          <div style={{
            maxWidth: '600px',
            margin: '0 auto',
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            border: `1px solid ${styles.primary}`
          }}>
            <h2 style={{ fontSize: '28px', marginBottom: '20px', color: styles.text }}>📝 Submit a Review</h2>
            <form>
              <div style={{ marginBottom: '15px' }}>
                <label>Email:</label><br />
                <input
                  type="email"
                  placeholder="Enter your email"
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ccc',
                    borderRadius: '5px'
                  }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label>Username:</label><br />
                <input
                  type="text"
                  placeholder="Enter your username"
                  defaultValue={username}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ccc',
                    borderRadius: '5px'
                  }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label>Message:</label><br />
                <textarea
                  rows="4"
                  placeholder="Enter your message"
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ccc',
                    borderRadius: '5px',
                    resize: 'none'
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="submit"
                  style={{
                    backgroundColor: styles.primary,
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Submit
                </button>
                <button
                  type="reset"
                  style={{
                    backgroundColor: '#ccc',
                    color: '#333',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        ) : isAboutPage ? (
          <>
            <h1 style={{ fontSize: '32px', marginBottom: '20px' }}>📘 About Us</h1>
            <p style={{ fontSize: '18px', lineHeight: '1.6', marginBottom: '20px' }}>
              Welcome to our event booking platform. We are dedicated to providing you with the best experience in discovering and booking events around you. Whether it's music concerts, festivals, or workshops, we make it easy and fun!
            </p>

            <div style={{ marginTop: '20px' }}>
              <h2 style={{ fontSize: '24px', color: '#4A90E2', marginBottom: '10px' }}>🎯 Our Mission</h2>
              <p style={{ fontSize: '16px', lineHeight: '1.6' }}>
                Our mission is to bring people together through unforgettable events. We strive to make your event booking journey seamless, trustworthy, and enjoyable from start to finish.
              </p>
            </div>

            <div style={{ marginTop: '30px' }}>
              <h2 style={{ fontSize: '24px', color: '#4A90E2', marginBottom: '10px' }}>📢 Connect With Us</h2>
              <div style={{ display: 'flex', gap: '30px', marginBottom: '20px', fontSize: '16px' }}>
                <div>📘 Facebook</div>
                <div>📷 Instagram</div>
                <div>🐦 Twitter</div>
                <div>💼 LinkedIn</div>
              </div>
              <div style={{ fontSize: '16px', color: '#2C3E50', lineHeight: '1.6' }}>
                <p>📧 Email: support@eventhub.com</p>
                <p>🏠 Address: 456 Event Avenue, City Central, TN 600002</p>
                <p>📞 Contact: +91 98765 12345</p>
              </div>
            </div>
          </>
        ) : (
          <>
            <h1 style={{ fontSize: '32px', marginBottom: '20px', color: styles.text }}>
              Welcome back, {username}!
            </h1>
            <p style={{ fontSize: '18px', color: styles.text, marginBottom: '30px' }}>
              This is your dashboard where you can view events, book tickets, and manage your activity.
            </p>

            <div style={{ textAlign: 'center' }}>
              <img
                src={evImg}
                alt="Event Banner"
                style={{
                  maxWidth: '85%',
                  height: 'auto',
                  borderRadius: '12px',
                  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)'
                }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
