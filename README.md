# Real-Time Expert Session Booking System

A simple student-level project for booking expert sessions with real-time slot updates.

## ⚡ Quick Start (No MongoDB Required!)

The fastest way to run the app is using **Mock Mode** (in-memory data):

### Terminal 1 - Backend:
```bash
cd /home/omkar/ReactInternProject/backend
npm install
npm run mock
```

### Terminal 2 - Frontend:
```bash
cd /home/omkar/ReactInternProject/frontend
npm install
npm start
```

### Open Browser:
http://localhost:3000

---

## 🎯 Option 2: With MongoDB (Real Database)

### Step 1: Get MongoDB
Choose one:
- **MongoDB Atlas (Cloud - Free)**: https://www.mongodb.com/atlas
- **Local MongoDB**: Install from https://www.mongodb.com/try/download/community

### Step 2: Update Connection String
Edit `backend/.env`:
```env
# For MongoDB Atlas (replace with your credentials)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/expert_booking

# OR for local MongoDB
MONGODB_URI=mongodb://localhost:27017/expert_booking
```

### Step 3: Run
```bash
cd backend && npm install && npm run dev
cd frontend && npm install && npm start
```

---

## Features

✅ Expert listing with search and filter  
✅ Expert detail page with available slots  
✅ **Real-time slot updates** when booked  
✅ Booking form with validation  
✅ My Bookings page  
✅ **Prevents double booking** (race condition handling)  

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/experts` | List experts with pagination |
| GET | `/api/experts/:id` | Get expert details |
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings?email=` | Get user's bookings |

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React |
| Backend | Node.js + Express |
| Database | MongoDB (or Mock mode) |
| Real-time | Socket.io |

## Project Structure

```
ProjectIntern/
├── backend/
│   ├── server.js           # Main server (MongoDB)
│   ├── server-mock.js      # Mock server (No DB needed)
│   ├── config/
│   │   ├── db.js           # MongoDB connection
│   │   └── mockData.js     # In-memory data
│   ├── controllers/        # API logic
│   ├── models/             # Mongoose models
│   └── routes/             # API routes
└── frontend/
    └── src/
        ├── screens/        # React pages
        └── services/       # API & Socket.io
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `MongoDB connection error` | Use `npm run mock` instead |
| `Port already in use` | Kill other node processes: `pkill node` |
| `npm install stuck` | Use `npm install --legacy-peer-deps` |
