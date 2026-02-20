const Expert = require('../models/Expert');
const Booking = require('../models/Booking');

// Get all experts with pagination, search, and filter
const getExperts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    const category = req.query.category || '';

    const query = {};
    
    // Search by name
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    
    // Filter by category
    if (category) {
      query.category = category;
    }

    const skip = (page - 1) * limit;

    const experts = await Expert.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Expert.countDocuments(query);

    res.json({
      experts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalExperts: total
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single expert with available slots
const getExpertById = async (req, res) => {
  try {
    const expert = await Expert.findById(req.params.id);
    
    if (!expert) {
      return res.status(404).json({ message: 'Expert not found' });
    }

    // Get all bookings for this expert to mark slots as booked
    const bookings = await Booking.find({ 
      expert: req.params.id,
      status: { $in: ['Pending', 'Confirmed'] }
    });

    // Create a copy of availability to modify
    const availability = expert.availability.map(day => ({
      date: day.date,
      slots: day.slots.map(slot => {
        const isBooked = bookings.some(
          b => b.date === day.date && b.timeSlot === slot.time
        );
        return {
          time: slot.time,
          isBooked: isBooked
        };
      })
    }));

    res.json({
      ...expert.toObject(),
      availability
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all categories
const getCategories = async (req, res) => {
  try {
    const categories = await Expert.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getExperts,
  getExpertById,
  getCategories
};
