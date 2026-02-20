import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ExpertList from './screens/ExpertList';
import ExpertDetail from './screens/ExpertDetail';
import MyBookings from './screens/MyBookings';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-brand">
            <Link to="/">ExpertBooking</Link>
          </div>
          <div className="nav-links">
            <Link to="/">Find Experts</Link>
            <Link to="/my-bookings">My Bookings</Link>
          </div>
        </nav>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<ExpertList />} />
            <Route path="/expert/:id" element={<ExpertDetail />} />
            <Route path="/my-bookings" element={<MyBookings />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
