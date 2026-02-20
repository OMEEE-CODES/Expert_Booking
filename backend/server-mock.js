const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');

const mockDB = require('./config/mockData');

const app = express();
const server = http.createServer(app);

// Socket.io setup
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from React build
app.use(express.static(path.join(__dirname, '../frontend/build')));

// Socket.io
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => console.log('Client disconnected:', socket.id));
});

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Mock server running (No MongoDB required)' });
});

// Expert routes
app.get('/api/experts', (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', category = '' } = req.query;
    const result = mockDB.getExperts(Number(page), Number(limit), search, category);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/experts/categories', (req, res) => {
  res.json(mockDB.getCategories());
});

app.get('/api/experts/:id', (req, res) => {
  const expert = mockDB.getExpertById(req.params.id);
  if (!expert) return res.status(404).json({ message: 'Expert not found' });
  res.json(expert);
});

// Booking routes
app.post('/api/bookings', (req, res) => {
  try {
    const { expertId, userName, userEmail, userPhone, date, timeSlot, notes } = req.body;
    
    if (!expertId || !userName || !userEmail || !userPhone || !date || !timeSlot) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }
    
    const booking = mockDB.createBooking({
      expertId, userName, userEmail, userPhone, date, timeSlot, notes
    });
    
    // Emit real-time update
    io.emit('slotBooked', { expertId, date, timeSlot, bookingId: booking._id });
    
    res.status(201).json({ message: 'Booking created', booking });
  } catch (err) {
    if (err.message === 'Slot already booked') {
      return res.status(409).json({ message: 'This slot is already booked' });
    }
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/bookings', (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ message: 'Email required' });
  res.json(mockDB.getBookingsByEmail(email));
});

// Handle React routing, return all requests to React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log('================================');
  console.log('🚀 SERVER RUNNING!');
  console.log('📱 No MongoDB required!');
  console.log(`🔌 API: http://localhost:${PORT}/api`);
  console.log(`🌐 Web: http://localhost:${PORT}`);
  console.log('================================');
});
