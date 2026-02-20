import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getExpertById, createBooking } from '../services/api';
import { connectSocket, subscribeToSlotUpdates, disconnectSocket } from '../services/socket';

const ExpertDetail = () => {
  const { id } = useParams();
  // eslint-disable-next-line no-unused-vars
  const navigate = useNavigate();
  
  const [expert, setExpert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Selected slot
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    userName: '',
    userEmail: '',
    userPhone: '',
    notes: ''
  });
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    fetchExpert();
    connectSocket();
    
    // Subscribe to real-time slot updates
    const unsubscribe = subscribeToSlotUpdates((data) => {
      if (data.expertId === id) {
        fetchExpert(); // Refresh to get updated slots
      }
    });

    return () => {
      unsubscribe();
      disconnectSocket();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchExpert = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getExpertById(id);
      setExpert(response.data);
    } catch (err) {
      setError('Failed to load expert details. Please try again.');
      console.error('Error fetching expert:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSlotSelect = (date, time) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setSuccess('');
    setError('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime) {
      setError('Please select a time slot');
      return;
    }

    if (!formData.userName || !formData.userEmail || !formData.userPhone) {
      setError('Please fill in all required fields');
      return;
    }

    setBookingLoading(true);
    setError('');
    setSuccess('');

    try {
      await createBooking({
        expertId: id,
        ...formData,
        date: selectedDate,
        timeSlot: selectedTime
      });
      
      setSuccess('Booking created successfully!');
      setFormData({ userName: '', userEmail: '', userPhone: '', notes: '' });
      setSelectedDate('');
      setSelectedTime('');
      fetchExpert(); // Refresh slots
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      if (err.response?.status === 409) {
        setError('This slot was just booked by someone else. Please select another slot.');
        fetchExpert(); // Refresh slots
      } else {
        setError(err.response?.data?.message || 'Failed to create booking. Please try again.');
      }
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading expert details...</div>;
  }

  if (!expert) {
    return <div className="error">Expert not found</div>;
  }

  return (
    <div className="expert-detail">
      <Link to="/" className="back-link">← Back to Experts</Link>
      
      <div className="expert-header">
        <img 
          src={expert.image} 
          alt={expert.name}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/150?text=Expert';
          }}
        />
        <div className="expert-header-info">
          <h1>{expert.name}</h1>
          <p className="expert-category">{expert.category}</p>
          <div className="expert-meta">
            <span className="rating">⭐ {expert.rating}</span>
            <span>📅 {expert.experience} years experience</span>
          </div>
          <p className="expert-bio">{expert.bio}</p>
        </div>
      </div>

      <div className="availability-section">
        <h2>Available Time Slots</h2>
        <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
          Select a date and time slot to book your session
        </p>
        
        {expert.availability?.map((day) => (
          <div key={day.date} className="date-section">
            <h3>{new Date(day.date).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</h3>
            <div className="slots-grid">
              {day.slots?.map((slot) => (
                <button
                  key={`${day.date}-${slot.time}`}
                  className={`slot-btn ${
                    slot.isBooked ? 'booked' : ''
                  } ${
                    selectedDate === day.date && selectedTime === slot.time 
                      ? 'selected' : ''
                  }`}
                  onClick={() => !slot.isBooked && handleSlotSelect(day.date, slot.time)}
                  disabled={slot.isBooked}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedDate && selectedTime && (
        <div className="booking-section">
          <h2>Book Your Session</h2>
          <p style={{ marginBottom: '1rem', color: '#2563eb' }}>
            Selected: {new Date(selectedDate).toLocaleDateString()} at {selectedTime}
          </p>
          
          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}
          
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Your Name *</label>
                <input
                  type="text"
                  name="userName"
                  value={formData.userName}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Your Email *</label>
                <input
                  type="email"
                  name="userEmail"
                  value={formData.userEmail}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="userPhone"
                  value={formData.userPhone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>
              <div className="form-group">
                <label>Selected Date</label>
                <input
                  type="text"
                  value={new Date(selectedDate).toLocaleDateString()}
                  readOnly
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Selected Time</label>
                <input
                  type="text"
                  value={selectedTime}
                  readOnly
                />
              </div>
              <div className="form-group">
                <label>Notes (Optional)</label>
                <input
                  type="text"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Any special requests?"
                />
              </div>
            </div>
            
            <button 
              type="submit" 
              className="book-btn"
              disabled={bookingLoading}
            >
              {bookingLoading ? 'Booking...' : 'Confirm Booking'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ExpertDetail;
