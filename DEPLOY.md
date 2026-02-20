# 🚀 Deployment Guide

## Current Status

✅ **Frontend Deployed**: https://frontend-l7xzwagh2-omkars-projects-e2146e4b.vercel.app

❌ **Backend**: Needs deployment (see options below)

---

## Option 1: Deploy to Render (Recommended - FREE)

### Step 1: Push to GitHub
```bash
# Create a GitHub repo first, then:
git remote add origin https://github.com/YOUR_USERNAME/expert-booking.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Render
1. Go to https://dashboard.render.com/
2. Click "New +" → "Blueprint"
3. Connect your GitHub repo
4. Render will auto-detect `render.yaml` and deploy!

**Your app will be live at**: `https://expert-booking-system.onrender.com`

---

## Option 2: Deploy to Fly.io (FREE)

```bash
# Install flyctl (if not already installed)
curl -L https://fly.io/install.sh | sh

# Login
flyctl auth login

# Deploy
flyctl launch
flyctl deploy
```

---

## Option 3: Deploy Backend + Frontend Separately

### Backend (Render/Railway/Fly.io)
Deploy the backend folder to any Node.js hosting service.

### Frontend (Already Done!)
Frontend is already deployed at: https://frontend-l7xzwagh2-omkars-projects-e2146e4b.vercel.app

**Note**: If you deploy backend separately, update the API URL in `frontend/.env.production`:
```
REACT_APP_API_URL=https://your-backend-url.com/api
```

Then rebuild and redeploy frontend.

---

## Option 4: Run Locally (No Deployment Needed)

```bash
# Terminal 1 - Backend
cd backend
npm run mock

# Terminal 2 - Frontend  
cd frontend
npm start
```

Open http://localhost:3000

---

## 📋 Features

✅ Expert listing with search and filter  
✅ Expert detail page with available slots  
✅ **Real-time slot updates** when booked  
✅ Booking form with validation  
✅ My Bookings page  
✅ **Prevents double booking**  

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React |
| Backend | Node.js + Express |
| Database | Mock Data (No MongoDB needed) |
| Real-time | Socket.io |
| Hosting | Vercel (Frontend) + Render/Fly.io (Backend) |
