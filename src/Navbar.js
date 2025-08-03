import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './styles'; // Replace this if you define primary color differently

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 30px',
        backgroundColor: styles.primary,
        color: 'white',
      }}
    >
      {/* Left - Logo */}
      <div
        style={{ fontWeight: 'bold', fontSize: '20px', cursor: 'pointer' }}
        onClick={() => navigate('/')}
      >
        EventPlace
      </div>

      {/* Right - Links */}
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <button
          onClick={() => navigate('/homee')}
          style={{
            color: 'white',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          Home
        </button>
        <button
          style={{
            padding: '8px 16px',
            backgroundColor: 'transparent',
            border: '2px solid white',
            color: 'white',
            borderRadius: '20px',
            cursor: 'pointer',
            fontSize: '16px',
          }}
          onClick={() => navigate('/loginn')}
        >
          Login
        </button>
        <button
          style={{
            padding: '8px 16px',
            backgroundColor: 'white',
            color: styles.primary,
            border: 'none',
            borderRadius: '20px',
            cursor: 'pointer',
            fontSize: '16px',
          }}
          onClick={() => navigate('/signupp')}
        >
          Signup
        </button>
      </div>
    </div>
  );
};

export default Navbar;
