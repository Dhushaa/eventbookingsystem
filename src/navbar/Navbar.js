 import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ backgroundColor: '#4A90E2', padding: '15px', display: 'flex', justifyContent: 'space-between' }}>
      <div style={{ color: 'white', fontWeight: 'bold', fontSize: '20px' }}>EventPlace</div>
      <div>
 <Link to="/" style={{ margin: '0 10px', color: 'white' }}>Home</Link>
        <Link to="/login" style={{ margin: '0 10px', color: 'white' }}>Login</Link>
        <Link to="/signup" style={{ margin: '0 10px', color: 'white' }}>Signup</Link>
      </div>
    </nav>
  );
}