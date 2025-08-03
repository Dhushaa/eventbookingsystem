import React, { useState } from 'react';
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Signupp() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/signup', formData);
      setMessage(res.data.message);

      // ✅ Navigate to /user after successful signup
      setTimeout(() => navigate('/user'), 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Something went wrong');
    }
  };

  const styles = {
    page: {
      display: 'flex',
      height: '100vh',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#F5F7FA',
      fontFamily: 'Segoe UI, sans-serif',
    },
    container: {
      display: 'flex',
      width: '800px',
      height: '550px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      borderRadius: '10px',
      overflow: 'hidden',
    },
    leftPanel: {
      flex: 1,
      background: 'linear-gradient(135deg, #004dff, #1e90ff)',
      color: 'white',
      padding: '40px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    rightPanel: {
      flex: 1,
      padding: '40px',
      backgroundColor: '#fff',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    heading: {
      fontSize: '32px',
      marginBottom: '15px',
      fontWeight: 'bold',
      color: '#fff',
    },
    paragraph: {
      fontSize: '16px',
      marginBottom: '30px',
      color: '#fff',
    },
    inputContainer: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '20px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      backgroundColor: '#fff',
      padding: '10px 12px',
    },
    icon: {
      marginRight: '10px',
      color: '#4A90E2',
    },
    input: {
      border: 'none',
      outline: 'none',
      fontSize: '16px',
      width: '100%',
    },
    button: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#4A90E2',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop: '10px',
    },
    signupInfo: {
      marginTop: '20px',
      textAlign: 'center',
    },
    signInBtn: {
      marginTop: '10px',
      padding: '10px 30px',
      background: 'linear-gradient(to right, #004dff, #50E3C2)',
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      cursor: 'pointer',
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Left Panel */}
        <div style={styles.leftPanel}>
          <h1 style={styles.heading}>Join Us Today!</h1>
          <p style={styles.paragraph}>
            Create your account and start managing events effortlessly.
          </p>
          <button style={styles.signInBtn}>Learn More</button>
        </div>

        {/* Right Panel */}
        <div style={styles.rightPanel}>
          <div style={styles.inputContainer}>
            <FaEnvelope style={styles.icon} />
            <input
              type="email"
              name="email"
              placeholder="Email address"
              style={styles.input}
              onChange={handleChange}
            />
          </div>

          <div style={styles.inputContainer}>
            <FaUser style={styles.icon} />
            <input
              type="text"
              name="username"
              placeholder="Username"
              style={styles.input}
              onChange={handleChange}
            />
          </div>

          <div style={styles.inputContainer}>
            <FaLock style={styles.icon} />
            <input
              type="password"
              name="password"
              placeholder="Password"
              style={styles.input}
              onChange={handleChange}
            />
          </div>

          <button style={styles.button} onClick={handleSubmit}>Sign Up</button>

          {message && (
            <p style={{ marginTop: '10px', color: message.includes("success") ? 'green' : 'red', fontWeight: 'bold' }}>
              {message}
            </p>
          )}

          <div style={styles.signupInfo}>
            <p>Already have an account?</p>
            <button
              style={styles.signInBtn}
              onClick={() => navigate('/loginn')}
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
