# MongoDB Atlas Database Setup Guide

## 🎯 Quick Setup (5 minutes)

### Step 1: Get MongoDB Atlas Connection String

1. Go to your MongoDB Atlas dashboard: https://cloud.mongodb.com/v2/6910de9e442a4e6c59a781da#/overview
2. Click **"Connect"** button on your cluster
3. Select **"Connect your application"**
4. Copy the connection string (looks like this):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 2: Configure Database User

1. In MongoDB Atlas, go to **Database Access** (left sidebar)
2. Ensure you have a database user created
3. Note down the **username** and **password**

### Step 3: Whitelist Your IP Address

1. Go to **Network Access** (left sidebar)
2. Click **"Add IP Address"**
3. Choose **"Allow Access from Anywhere"** (for development)
   - Or add your specific IP address for security

### Step 4: Create `.env` File

1. In your project root folder (`d:\3-1 KMIT CLG\PS-3 project`), create a new file named `.env`
2. Copy the template from `.env.example`
3. Replace the connection string with your actual values:

```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/mimicsDB?retryWrites=true&w=majority
PORT=5000
```

**Important:** 
- Replace `your-username` with your MongoDB Atlas username
- Replace `your-password` with your MongoDB Atlas password
- Replace `cluster0.xxxxx` with your actual cluster address
- Keep `mimicsDB` as the database name

### Step 5: Start the Server

Open terminal in your project folder and run:

```bash
npm run dev
```

You should see:
```
Server running on port 5000
Connected to MongoDB successfully
```

### Step 6: Test the Application

1. Open your browser and go to: `http://localhost:5000/Open.html`
2. Click "Enter Platform"
3. Try creating an account (signup)
4. Try logging in

---

## 📊 Database Structure

Your MongoDB database will automatically create these collections:

### 1. **users** - User accounts
- `fullname`: User's full name
- `email`: Email address (unique)
- `username`: Username (unique)
- `password`: Hashed password (bcrypt)
- `createdAt`: Account creation timestamp

### 2. **usersettings** - User preferences
- `userId`: Reference to user
- `publicMode`: Boolean
- `desktopNotification`: Boolean
- `focusedInbox`: Boolean
- `conversationView`: String (newest-top/newest-bottom/off)
- `readingPanel`: String (right/left/off)

### 3. **conversionhistories** - Text/Voice conversion logs
- `userId`: Reference to user
- `type`: 'text-to-voice' or 'voice-to-text'
- `input`: Original input
- `output`: Conversion result
- `timestamp`: When conversion happened

### 4. **learningprogresses** - Course tracking
- `userId`: Reference to user
- `courseId`: Course identifier
- `courseName`: Course name
- `progress`: Percentage (0-100)
- `completed`: Boolean
- `lastAccessed`: Last access timestamp
- `timeSpent`: Time in minutes

---

## 🔌 API Endpoints

Your backend provides these endpoints:

### Authentication
- `POST /api/signup` - Create new account
- `POST /api/login` - User login

### User Management
- `GET /api/user/:userId` - Get user profile

### Settings
- `GET /api/settings/:userId` - Get user settings
- `PUT /api/settings/:userId` - Update settings

### Conversion History
- `POST /api/conversions` - Save conversion
- `GET /api/conversions/:userId` - Get user's conversions
- `DELETE /api/conversions/:conversionId` - Delete conversion

### Learning Progress
- `GET /api/learning-progress/:userId` - Get progress
- `POST /api/learning-progress` - Update progress

---

## 🐛 Troubleshooting

### "MongoDB connection error"
- Check your `.env` file has the correct connection string
- Verify your MongoDB Atlas password is correct
- Ensure your IP is whitelisted in Network Access

### "Cannot connect to server"
- Make sure you ran `npm install` first
- Check if port 5000 is already in use
- Try restarting the server with `npm run dev`

### "User already exists"
- The email or username is already registered
- Try a different email/username

---

## 🔒 Security Notes

- ✅ `.env` file is gitignored (never commit it!)
- ✅ Passwords are hashed with bcrypt
- ✅ MongoDB connection uses SSL/TLS
- ⚠️ For production, use specific IP whitelisting
- ⚠️ Add JWT tokens for session management (future enhancement)

---

## ✅ Verification Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Database user created with password
- [ ] IP address whitelisted
- [ ] `.env` file created with correct connection string
- [ ] Dependencies installed (`npm install`)
- [ ] Server starts without errors
- [ ] Can access `http://localhost:5000/Open.html`
- [ ] Signup creates user in database
- [ ] Login works with created account

---

**Need help?** Check the MongoDB Atlas documentation or review the error messages in your terminal.
