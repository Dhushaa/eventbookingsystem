import React from 'react';
import './App.css';
import axios from 'axios';
import Signupp from './Signupp/Signupp';
import Loginn from './Loginn/Loginn';
import EventForm from './EventForm/EventForm';
import About from './About/About';
import Event from './Event/Event';
import Book from './Book/Book';
import Payment from './Payment/Payment';
import Receipt from './Payment/Receipt';
import Admin from './Admin/Admin';
import User from './User/User';
import Homee from './Homee/Homee';
import Add from './Admin/Add';
import Exhibition from './Exhibition/Exhibition';
import Workshop from './Workshop/Workshop';
import sports from './Sports/Sports';
import EventorgForm from './EventorgForm/EventorgForm';
import Concert from './Concert/Concert';
import Events from './Events/Events';
import scienceImg from './Images/science.jpg';
import concertImg from './Images/concert.jpg';
import workImg from './Images/work.jpg';
import sportsImg from './Images/sports.jpg';

 // Adjust the path
import './index.css';
import { Routes, Route, Link } from 'react-router-dom';
import Sports from './Sports/Sports';
import ReceiptPage from './Payment/Receipt';

function App() {
  return (
    <div className="App">
      <header style={{
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '15px 40px',
  backgroundColor: '#4A90E2',
  color: 'white'
}}>
  <div style={{ fontSize: '24px', fontWeight: 'bold' }}>EventPlace</div>

  <nav style={{ display: 'flex', gap: '20px' }}>
    <Link to="/homee" style={{ color: 'white', textDecoration: 'none', fontWeight: '500', fontSize: '16px' }}>Home</Link>

    <Link to="/loginn" style={{
      color: 'white',
      border: '2px solid white',
      borderRadius: '25px',
      padding: '5px 15px',
      textDecoration: 'none',
      fontWeight: '500',
      fontSize: '16px'
    }}>
      Login
    </Link>

    <Link to="/signupp" style={{
      backgroundColor: 'white',
      color: '#4A90E2',
      borderRadius: '25px',
      padding: '5px 15px',
      textDecoration: 'none',
      fontWeight: '500',
      fontSize: '16px'
    }}>
      Signup
    </Link>
  </nav>
</header>

      <Routes>
        <Route path="/homee" element={<Homee />} />
         <Route path="/review" element={<User />} />
         <Route path="/abouts" element={<User />} />
        <Route path="/signupp" element={<Signupp />} />
     <Route path="/exhibition" element={<Exhibition />} />
     <Route path="/workshop" element={<Workshop />} />
          <Route path="/sports" element={<Sports />} />
         <Route path="/loginn" element={<Loginn />} />
        <Route path="/book" element={<Book />} />
        <Route path="/event-form" element={<EventForm />} />
         <Route path="/eventorg-form" element={<EventorgForm />} />
        <Route path="/about" element={<About />} />
        <Route path="/event" element={<Event />} />
         <Route path="/events" element={<Events />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/receipt" element={<Receipt />} />
         <Route path="/concert" element={<Concert />} />
            <Route path="/admin" element={<Admin />} />
                 <Route path="/user" element={<User />} />
                    <Route path="/admin/add" element={<Add />} />

      </Routes>
    </div>
  );
}
export default App;
