#!/bin/bash

echo "Starting Expert Booking System..."
echo "================================"

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null
then
    echo "⚠️  Warning: MongoDB doesn't seem to be running."
    echo "Please start MongoDB first:"
    echo "  sudo systemctl start mongod  (Linux)"
    echo "  brew services start mongodb-community (Mac)"
    echo ""
    read -p "Press Enter to continue anyway or Ctrl+C to exit..."
fi

# Install dependencies if needed
if [ ! -d "backend/node_modules" ]; then
    echo "Installing backend dependencies..."
    cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
    echo "Installing frontend dependencies..."
    cd frontend && npm install && cd ..
fi

# Start backend in background
echo "Starting Backend Server..."
cd backend && npm run dev &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend
echo "Starting Frontend..."
cd frontend && npm start &
FRONTEND_PID=$!

echo ""
echo "================================"
echo "✅ Both servers are running!"
echo "📱 Frontend: http://localhost:3000"
echo "🔌 Backend: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo "================================"

# Trap Ctrl+C to kill both processes
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT

# Wait
wait
