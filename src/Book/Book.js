import React, { useState } from 'react';
import './Book.css';

function Book() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    number: 1
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleNumberChange = (delta) => {
    setFormData((prev) => ({
      ...prev,
      number: Math.max(1, prev.number + delta)
    }));
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="book-container">
      <div className="left">
        <h1>Buy<br />Tickets</h1>
        
      </div>
      <div className="right">
        <h2>The Event place</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
          <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
<input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
          <div className="number-field">
            <label>Tickets:</label>
            <button type="button" onClick={() => handleNumberChange(-1)}>-</button>
            <span>{formData.number}</span>
            <button type="button" onClick={() => handleNumberChange(1)}>+</button>
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Book;

