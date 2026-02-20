import React, { useState, useEffect } from 'react';
import { getBookingsByEmail } from '../services/api';

const MyBookings = () => {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  // Load email from localStorage on mount
  useEffect(() => {
    const savedEmail = localStorage.getItem('userEmail');
    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setError('Please enter your email');
      return;
    }

    // Save email to localStorage for convenience
    localStorage.setItem('userEmail', email);

    try {
      setLoading(true);
      setError('');
      const response = await getBookingsByEmail(email);
      setBookings(response.data);
      setSearched(true);
    } catch (err) {
      setError('Failed to fetch bookings. Please try again.');
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'pending';
      case 'confirmed': return 'confirmed';
      case 'completed': return 'completed';
      case 'cancelled': return 'cancelled';
      default: return 'pending';
    }
  };

  return (
    <div className="my-bookings">
      <h1>My Bookings</h1>
      
      <form onSubmit={handleSearch} className="email-search">
        <input
          type="email"
          placeholder="Enter your email to view bookings"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Loading...' : 'View Bookings'}
        </button>
      </form>

      {error && <div className="error">{error}</div>}

      {searched && !loading && bookings.length === 0 && (
        <div className="no-bookings">
          <p>No bookings found for {email}</p>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Book your first session from the experts page!
          </p>
        </div>
      )}

      {bookings.length > 0 && (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div key={booking._id} className="booking-card">
              <div className="booking-info">
                <h3>{booking.expert?.name || 'Expert'}</h3>
                <p>📅 {new Date(booking.date).toLocaleDateString()} at {booking.timeSlot}</p>
                <p>📧 {booking.userEmail}</p>
                <p>📱 {booking.userPhone}</p>
                {booking.notes && <p>📝 {booking.notes}</p>}
                <span className={`status ${getStatusClass(booking.status)}`}>
                  {booking.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
