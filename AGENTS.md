# Real-Time Expert Session Booking System

## Project Overview

This is a **48-hour internship assignment** to build a Real-Time Expert Session Booking System. The project has a hard deadline of Saturday EOD.

### Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend | React Native (preferred) OR React (Web) |
| Backend | Node.js + Express |
| Database | MongoDB |
| Real-time | Socket.io (preferred) OR Polling mechanism |

### Core Features

1. **Expert Listing Screen** - Display experts with name, category, experience, rating; search, filter, pagination
2. **Expert Detail Screen** - Show expert details with available time slots grouped by date (real-time updates)
3. **Booking Screen** - Form with name, email, phone, date, time slot, notes; validation and success feedback
4. **My Bookings Screen** - Display user bookings by email with status (Pending, Confirmed, Completed)

---

## Project Structure

```
/home/omkar/ReactInternProject/
├── ProjectIntern/
│   └── project.md          # Requirements specification
├── backend/                # Node.js + Express backend
│   ├── config/             # Database configuration
│   ├── controllers/        # API controllers
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── utils/              # Utility functions
│   ├── .env                # Environment variables
│   └── server.js           # Entry point
├── frontend/               # React/React Native frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── screens/        # Page/Screen components
│   │   ├── services/       # API service calls
│   │   ├── context/        # React context (state management)
│   │   ├── hooks/          # Custom hooks
│   │   └── utils/          # Utility functions
│   └── package.json
└── AGENTS.md               # This file
```

---

## Required Backend APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/experts` | List experts with pagination + filter |
| GET | `/experts/:id` | Get expert details with available slots |
| POST | `/bookings` | Create a new booking |
| PATCH | `/bookings/:id/status` | Update booking status |
| GET | `/bookings?email=` | Get bookings by user email |

---

## Critical Requirements

### 1. Prevent Double Booking
- **Race Condition Handling**: Must prevent same expert + same date + same time slot from being booked twice
- Use database transactions or atomic operations for booking creation

### 2. Real-Time Slot Updates
- Use **Socket.io** (preferred) OR polling mechanism
- When a slot is booked, update availability in real-time for all connected clients

### 3. Error Handling
- Proper validation on all inputs
- Meaningful error responses
- Use environment variables for sensitive configuration

---

## Build and Run Commands

### Backend
```bash
cd backend
npm install
npm start          # Production mode
npm run dev        # Development mode (with nodemon)
```

### Frontend (React Web)
```bash
cd frontend
npm install
npm start          # Development server
npm run build      # Production build
```

### Frontend (React Native)
```bash
cd frontend
npm install
npx react-native run-android    # Android
npx react-native run-ios        # iOS
```

---

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/expert_booking
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

---

## Testing Strategy

### Backend Testing
- Test race condition handling for concurrent bookings
- Validate API responses and error handling
- Test real-time slot updates via Socket.io

### Frontend Testing
- Test loading and error states
- Validate form inputs
- Test real-time updates on slot availability

---

## Development Guidelines

### Code Organization
- Follow MVC pattern for backend (routes / controllers / models)
- Use functional components with hooks for React/React Native
- Keep components modular and reusable

### State Management
- Use React Context or Redux for global state
- Manage socket connections in a dedicated service/context

### Security Considerations
- Never commit `.env` files to version control
- Validate all user inputs on both client and server
- Use CORS properly for production deployment

---

## Submission Requirements

1. **GitHub repository link** - Code must be pushed to a public repository
2. **Demo video** - One video showing the application/website functionality
3. **Deployment** (optional but preferred) - Deploy backend and frontend

---

## Notes for AI Agents

- This project is a **time-bound assignment** - prioritize working features over perfect code
- Focus on the **critical requirements**: double-booking prevention and real-time updates
- The frontend can be **React (web)** if React Native is not familiar
- **MongoDB** is the required database - ensure proper schema design for expert availability
- Use **Socket.io** for real-time features if possible, fallback to polling only if necessary
