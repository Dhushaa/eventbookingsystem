import React, { useState, useEffect } from 'react';
import './Admin.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  FaTachometerAlt, FaUsers, FaCalendarAlt,
  FaChartBar, FaSignOutAlt, FaEdit, FaTrash, FaPlusCircle
} from 'react-icons/fa';

function Admin() {
  const [activePage, setActivePage] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [editUserId, setEditUserId] = useState(null);
  const [editForm, setEditForm] = useState({ Username: '', Email: '' });

  const [events, setEvents] = useState([]);
  const [editEventId, setEditEventId] = useState(null);
  const [editEventForm, setEditEventForm] = useState({
    Event_name: '',
    Event_type: '',
    Location: '',
    Date: '',
    Time: ''
  });

  const [reviews, setReviews] = useState([]); // initially empty

  const navigate = useNavigate();

  useEffect(() => {
    if (activePage === 'users') {
      fetchUsers();
    } else if (activePage === 'events') {
      fetchEvents();
    } else if (activePage === 'reviews') {
      fetchReviews();
    }
  }, [activePage]);
const fetchUsers = () => {
  axios.get('http://localhost:5000/api/admin/users')
    .then(response => {
      console.log('Fetched users:', response.data); // 👉 check browser console
      setUsers(response.data);
    })
    .catch(error => {
      console.error('Error fetching users:', error);
      setUsers([]);
    });
};


  const fetchEvents = () => {
    axios.get('http://localhost:5000/api/admin/events')
      .then(response => setEvents(response.data))
      .catch(() => setEvents([]));
  };

  const fetchReviews = () => {
    axios.get('http://localhost:5000/api/admin/reviews')
      .then(response => setReviews(response.data))
      .catch(() => setReviews([]));
  };

  const handleEditClick = (user) => {
    setEditUserId(user.ID);
    setEditForm({ Username: user.Username, Email: user.Email });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = (id) => {
    setUsers(users.map(user => (user.ID === id ? { ...user, ...editForm } : user)));
    setEditUserId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.ID !== id));
    }
  };

  const handleEventEditClick = (event) => {
    setEditEventId(event.ID);
    setEditEventForm({ ...event });
  };

  const handleEventEditChange = (e) => {
    setEditEventForm({ ...editEventForm, [e.target.name]: e.target.value });
  };

  const handleEventEditSubmit = (id) => {
    setEvents(events.map(event => (event.ID === id ? { ...event, ...editEventForm } : event)));
    setEditEventId(null);
  };

  const handleEventDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(event => event.ID !== id));
    }
  };

  return (
    <div className="admin-container">
      <aside className="sidebar">
        <h2>Admin Panel</h2>
        <ul>
          <li onClick={() => setActivePage('dashboard')}><FaTachometerAlt /> Dashboard</li>
          <li onClick={() => setActivePage('users')}><FaUsers /> User Management</li>
          <li onClick={() => navigate('/admin/add')}><FaPlusCircle /> Add Event</li>
          <li onClick={() => setActivePage('events')}><FaCalendarAlt /> Events</li>
          <li onClick={() => setActivePage('reviews')}><FaChartBar /> User Reviews</li>
          <li onClick={() => navigate('/loginn')}><FaSignOutAlt /> Logout</li>
        </ul>
      </aside>

      <main className="main-content">
        {activePage === 'dashboard' && (
          <div>
            <h2>Dashboard</h2>
            <p>Welcome to the admin dashboard!</p>
          </div>
        )}

        {activePage === 'users' && (
          <div>
            <h2>User Management</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
              <thead>
                <tr><th>ID</th><th>Username</th><th>Email</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.ID}>
                    <td>{user.ID}</td>
                    <td>{editUserId === user.ID ? (
                      <input name="Username" value={editForm.Username} onChange={handleEditChange} />
                    ) : user.Username}</td>
                    <td>{editUserId === user.ID ? (
                      <input name="Email" value={editForm.Email} onChange={handleEditChange} />
                    ) : user.Email}</td>
                    <td>
                      {editUserId === user.ID ? (
                        <>
                          <button onClick={() => handleEditSubmit(user.ID)}>Save</button>
                          <button onClick={() => setEditUserId(null)}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <FaEdit onClick={() => handleEditClick(user)} style={{ marginRight: '10px', cursor: 'pointer' }} />
                          <FaTrash onClick={() => handleDelete(user.ID)} style={{ color: 'red', cursor: 'pointer' }} />
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activePage === 'events' && (
          <div>
            <h2>Event Management</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
              <thead>
                <tr><th>ID</th><th>Event Name</th><th>Type</th><th>Location</th><th>Date</th><th>Time</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {events.map(event => (
                  <tr key={event.ID}>
                    <td>{event.ID}</td>
                    <td>{editEventId === event.ID ? (
                      <input name="Event_name" value={editEventForm.Event_name} onChange={handleEventEditChange} />
                    ) : event.Event_name}</td>
                    <td>{editEventId === event.ID ? (
                      <input name="Event_type" value={editEventForm.Event_type} onChange={handleEventEditChange} />
                    ) : event.Event_type}</td>
                    <td>{editEventId === event.ID ? (
                      <input name="Location" value={editEventForm.Location} onChange={handleEventEditChange} />
                    ) : event.Location}</td>
                    <td>{editEventId === event.ID ? (
                      <input name="Date" value={editEventForm.Date} onChange={handleEventEditChange} />
                    ) : event.Date}</td>
                    <td>{editEventId === event.ID ? (
                      <input name="Time" value={editEventForm.Time} onChange={handleEventEditChange} />
                    ) : event.Time}</td>
                    <td>
                      {editEventId === event.ID ? (
                        <>
                          <button onClick={() => handleEventEditSubmit(event.ID)}>Save</button>
                          <button onClick={() => setEditEventId(null)}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <FaEdit onClick={() => handleEventEditClick(event)} style={{ marginRight: '10px', cursor: 'pointer' }} />
                          <FaTrash onClick={() => handleEventDelete(event.ID)} style={{ color: 'red', cursor: 'pointer' }} />
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activePage === 'reviews' && (
          <div>
            <h2>User Reviews</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
              <thead>
                <tr><th>Email</th><th>Username</th><th>Message</th></tr>
              </thead>
              <tbody>
                {reviews.map(review => (
                  <tr key={review.id}>
                    <td>{review.email}</td>
                    <td>{review.username}</td>
                    <td>{review.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default Admin;
