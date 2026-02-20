const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  time: {
    type: String,
    required: true
  },
  isBooked: {
    type: Boolean,
    default: false
  },
  bookedBy: {
    type: String,
    default: null
  }
});

const dayAvailabilitySchema = new mongoose.Schema({
  date: {
    type: String,
    required: true
  },
  slots: [slotSchema]
});

const expertSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  experience: {
    type: Number,
    required: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/150'
  },
  bio: {
    type: String,
    default: ''
  },
  availability: [dayAvailabilitySchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Expert', expertSchema);
