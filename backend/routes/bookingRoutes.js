const express = require('express');
const router = express.Router();
const { 
  createBooking, 
  getBookingsByEmail, 
  updateBookingStatus,
  getAllBookings 
} = require('../controllers/bookingController');

// Export a function that accepts io
module.exports = (io) => {
  // Create booking - pass io for real-time updates
  router.post('/', (req, res) => createBooking(req, res, io));
  
  // Get all bookings
  router.get('/all', getAllBookings);
  
  // Get bookings by email
  router.get('/', getBookingsByEmail);
  
  // Update booking status
  router.patch('/:id/status', updateBookingStatus);

  return router;
};
