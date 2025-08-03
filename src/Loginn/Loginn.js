import React, { useState } from 'react';
import { FaUser, FaLock } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Loginn() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ username: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    if (formData.username === 'admin' && formData.password === '1234') {
      navigate('/admin');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/loginn', formData);
      if (res.data.success) {
        navigate('/user');
      } else {
        setMessage('Login failed');
      }
    } catch (err) {
      setMessage(err.response?.data?.error || 'Incorrect username or password. Try again.');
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
      height: '500px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      borderRadius: '10px',
      overflow: 'hidden',
    },
    leftPanel: {
      flex: 1,
      background: 'linear-gradient(135deg, #4A90E2, #50E3C2)',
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
    signup: {
      marginTop: '20px',
      textAlign: 'center',
    },
    signBtn: {
      marginTop: '10px',
      padding: '10px 30px',
      background: 'linear-gradient(to right, #4A90E2, #50E3C2)',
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
        <div style={styles.leftPanel}>
          <h1 style={styles.heading}>Hello, welcome!</h1>
          <p style={styles.paragraph}>Connect and manage your events easily.</p>
          <button style={styles.signBtn}>View more</button>
        </div>

        <div style={styles.rightPanel}>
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

          <button style={styles.button} onClick={handleLogin}>Login</button>

          {message && (
            <p style={{ color: 'red', marginTop: '10px', fontWeight: 'bold' }}>{message}</p>
          )}

          <div style={styles.signup}>
            <p>Not a member yet?</p>
            <button style={styles.signBtn} onClick={() => navigate('/signupp')}>
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
