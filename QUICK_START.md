# 🚀 Quick Start Guide - Fix Database Issue

## 3 Simple Steps to Get Your Backend Running

### Step 1: Install Dependencies (1 minute)
Open Command Prompt in your project folder and run:
```cmd
cd "d:\3-1 KMIT CLG\PS-3 project"
npm install
```

### Step 2: Setup Database (3 minutes)

**Choose ONE option:**

#### **Option A: MongoDB Atlas (Recommended - Cloud, No Installation)**

1. Go to: https://cloud.mongodb.com/
2. Sign up / Login (free)
3. Create a **Free Cluster** (M0 Sandbox)
4. Click **"Connect"** → **"Connect your application"**
5. Copy the connection string (looks like):
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/
   ```

6. **Whitelist your IP:**
   - Go to **Network Access** (left sidebar)
   - Click **"Add IP Address"**
   - Select **"Allow Access from Anywhere"** (0.0.0.0/0)
   - Confirm

7. **Create `.env` file** in your project root:
   - Right-click in project folder → New → Text Document
   - Name it: `.env` (no .txt extension)
   - Add this content:
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/mimicsDB?retryWrites=true&w=majority
   PORT=5000
   ```
   - Replace `your-username`, `your-password`, and `cluster0.xxxxx` with YOUR values

#### **Option B: Local MongoDB (Advanced)**

1. Download MongoDB Community Server: https://www.mongodb.com/try/download/community
2. Install with default settings
3. Start MongoDB service:
   ```cmd
   net start MongoDB
   ```
4. Create `.env` file:
   ```
   MONGODB_URI=mongodb://localhost:27017/mimicsDB
   PORT=5000
   ```

### Step 3: Test & Run (1 minute)

**Test database connection first:**
```cmd
npm run test-db
```

✅ If you see "SUCCESS! MongoDB Connected!" → Proceed

**Start the server:**
```cmd
npm start
```

✅ You should see:
```
✅ Connected to MongoDB successfully!
Server running on port 5000
```

**Open your browser:**
```
http://localhost:5000/Open.html
```

---

## ❌ Still Not Working?

### Error: "Cannot find module"
```cmd
npm install
```

### Error: "ECONNREFUSED" or "Connection timeout"
- MongoDB is not running
- Use **MongoDB Atlas** (Option A - easier!)

### Error: "Authentication failed"
- Wrong username/password in `.env` file
- Double-check your MongoDB Atlas credentials

### Error: "IP not whitelisted"
- Go to MongoDB Atlas → Network Access
- Add IP: 0.0.0.0/0

### Error: "Port 5000 already in use"
Find and kill the process:
```cmd
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

---

## 📁 Project Structure (Make sure you have these files)

```
PS-3 project/
├── server.js              ✅ (Your backend)
├── package.json           ✅ (Dependencies)
├── .env                   ⬅️ YOU NEED TO CREATE THIS!
├── .env.example           ✅ (Template)
├── test-db.js             ✅ (Test script)
├── node_modules/          ✅ (Created by npm install)
├── login.html             ✅ (Frontend)
├── Main.html              ✅ (Frontend)
└── TROUBLESHOOTING.md     ✅ (Detailed help)
```

---

## 🎯 Most Common Issue: Missing `.env` File

**The #1 reason backend doesn't work:**
- You didn't create the `.env` file
- OR it's in the wrong location
- OR it has wrong credentials

**Fix:**
1. Create `.env` in project root folder
2. Add your MongoDB connection string
3. Save the file
4. Run `npm run test-db` to verify

---

## Need More Help?

1. Read: `TROUBLESHOOTING.md` (detailed guide)
2. Check: `DATABASE_SETUP.md` (database setup)
3. Copy the EXACT error message from terminal
4. Search the error message online

---

## Verification Checklist

Before asking for help, verify:

- [ ] Node.js is installed (`node --version`)
- [ ] npm is installed (`npm --version`)
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file exists in project root
- [ ] `.env` has correct MONGODB_URI
- [ ] MongoDB Atlas IP is whitelisted (if using Atlas)
- [ ] No other process using port 5000
- [ ] `npm run test-db` shows success

---

**Time to get running: ~5 minutes**
**Recommended: Use MongoDB Atlas (Option A)**
