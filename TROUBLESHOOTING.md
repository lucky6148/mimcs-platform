# 🔧 Backend Troubleshooting Guide

## Issue: "Backend not running" / "Database connection error"

### Step 1: Check if Node.js is installed

Open CMD and run:
```cmd
node --version
npm --version
```

**If not installed:** Download from https://nodejs.org/ (LTS version)

---

### Step 2: Install Dependencies

In your project folder, run:
```cmd
cd "d:\3-1 KMIT CLG\PS-3 project"
npm install
```

Wait for all packages to install.

---

### Step 3: Choose Database Option

#### **Option A: MongoDB Atlas (Cloud - Easiest)**

1. **Go to MongoDB Atlas:** https://cloud.mongodb.com/
2. **Create free cluster** (if you haven't)
3. **Get connection string:**
   - Click "Connect" → "Connect your application"
   - Copy the connection string
4. **Create `.env` file** in project root:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/mimicsDB?retryWrites=true&w=majority
   PORT=5000
   ```
   Replace `username`, `password`, and `cluster0.xxxxx` with your actual values

5. **Whitelist IP address:**
   - Go to Network Access
   - Add IP: 0.0.0.0/0 (allow from anywhere)

#### **Option B: Local MongoDB Installation**

1. **Download MongoDB Community Server:**
   - https://www.mongodb.com/try/download/community
   - Install with default settings

2. **Start MongoDB Service:**
   ```cmd
   net start MongoDB
   ```

3. **Create `.env` file** (optional):
   ```
   MONGODB_URI=mongodb://localhost:27017/mimicsDB
   PORT=5000
   ```

---

### Step 4: Start the Server

```cmd
npm start
```

**OR** for development with auto-restart:
```cmd
npm run dev
```

---

### Step 5: Verify It's Working

You should see:
```
Server running on port 5000
Connected to MongoDB successfully
```

Open browser: `http://localhost:5000/Open.html`

---

## Common Error Messages & Fixes

### ❌ "Cannot find module 'express'"
**Fix:** Run `npm install`

### ❌ "MongoDB connection error: connect ECONNREFUSED"
**Fix:** 
- MongoDB is not running locally
- Use MongoDB Atlas instead (Option A above)
- OR install and start MongoDB service

### ❌ "MongoServerError: bad auth"
**Fix:** 
- Wrong username/password in `.env`
- Update MONGODB_URI with correct credentials

### ❌ "IP address not whitelisted"
**Fix:**
- Go to MongoDB Atlas → Network Access
- Add IP: 0.0.0.0/0 (development)

### ❌ "Port 5000 is already in use"
**Fix:**
```cmd
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

### ❌ ".env file not found" or using default connection
**Fix:**
- Create `.env` file in project root
- Copy from `.env.example`
- Fill in your MongoDB connection string

---

## Quick Test Commands

### Test if server file has syntax errors:
```cmd
node -c server.js
```

### Test MongoDB connection separately:
```cmd
node -e "const mongoose = require('mongoose'); mongoose.connect('your-connection-string').then(() => console.log('Connected!')).catch(err => console.error(err));"
```

### Check what's running on port 5000:
```cmd
netstat -ano | findstr :5000
```

---

## Still Not Working?

1. **Check terminal output** - Copy the exact error message
2. **Verify file structure:**
   ```
   PS-3 project/
   ├── server.js
   ├── package.json
   ├── .env (you need to create this!)
   ├── node_modules/ (created by npm install)
   └── login.html
   ```

3. **Test with simple connection:**
   Create `test-db.js`:
   ```javascript
   require('dotenv').config();
   const mongoose = require('mongoose');
   
   const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mimicsDB';
   console.log('Attempting to connect to:', MONGODB_URI);
   
   mongoose.connect(MONGODB_URI)
     .then(() => {
       console.log('✅ MongoDB Connected Successfully!');
       process.exit(0);
     })
     .catch(err => {
       console.error('❌ Connection Failed:', err.message);
       process.exit(1);
     });
   ```
   
   Run: `node test-db.js`

---

## Recommended Setup (Fastest)

1. ✅ Use **MongoDB Atlas** (cloud, no local installation needed)
2. ✅ Create `.env` file with Atlas connection string
3. ✅ Run `npm install`
4. ✅ Run `npm start`

**Time:** ~5 minutes to setup
