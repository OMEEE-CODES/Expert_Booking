const Booking = require('../models/Booking');
const Expert = require('../models/Expert');

// Create a new booking
const createBooking = async (req, res, io) => {
  try {
    const { expertId, userName, userEmail, userPhone, date, timeSlot, notes } = req.body;

    // Validation
    if (!expertId || !userName || !userEmail || !userPhone || !date || !timeSlot) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if expert exists
    const expert = await Expert.findById(expertId);
    if (!expert) {
      return res.status(404).json({ message: 'Expert not found' });
    }

    // Check if slot is already booked
    const existingBooking = await Booking.findOne({
      expert: expertId,
      date: date,
      timeSlot: timeSlot,
      status: { $in: ['Pending', 'Confirmed'] }
    });

    if (existingBooking) {
      return res.status(409).json({ message: 'This slot is already booked. Please select another slot.' });
    }

    // Create booking
    const booking = await Booking.create({
      expert: expertId,
      userName,
      userEmail,
      userPhone,
      date,
      timeSlot,
      notes,
      status: 'Pending'
    });

    // Populate expert details
    await booking.populate('expert');

    // Emit real-time update to all clients
    io.emit('slotBooked', {
      expertId,
      date,
      timeSlot,
      bookingId: booking._id
    });

    res.status(201).json({
      message: 'Booking created successfully',
      booking
    });
  } catch (error) {
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This slot is already booked. Please select another slot.' });
    }
    res.status(500).json({ message: error.message });
  }
};

// Get bookings by email
const getBookingsByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const bookings = await Booking.find({ userEmail: email })
      .populate('expert', 'name category image')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update booking status
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!['Pending', 'Confirmed', 'Completed', 'Cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('expert');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json({
      message: 'Status updated successfully',
      booking
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all bookings (for admin)
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('expert', 'name category')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getBookingsByEmail,
  updateBookingStatus,
  getAllBookings
};
