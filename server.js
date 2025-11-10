const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');
require('dotenv').config();

const app = express();

app.use(bodyParser.json());
app.use(cors());
app.use(express.static(__dirname)); // Serve static files (HTML, CSS, JS)

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mimicsDB';

console.log('\n=================================');
console.log('🚀 Starting MIMICS Server...');
console.log('=================================\n');

// Check if .env exists
const fs = require('fs');
if (!fs.existsSync('.env')) {
    console.log('⚠️  WARNING: .env file not found!');
    console.log('   Using default connection: mongodb://localhost:27017/mimicsDB');
    console.log('   For production, create .env with MONGODB_URI\n');
}

console.log('📡 Connecting to MongoDB...');
mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 10000 // 10 second timeout
}).then(() => {
    console.log('✅ Connected to MongoDB successfully!');
    console.log('   Database: ' + mongoose.connection.name);
    console.log('=================================\n');
}).catch((err) => {
    console.error('\n❌ MongoDB connection error:');
    console.error('   ' + err.message);
    console.error('\n🔧 Troubleshooting:');
    
    if (err.message.includes('ECONNREFUSED')) {
        console.error('   → MongoDB is not running locally');
        console.error('   → Install MongoDB OR use MongoDB Atlas');
        console.error('   → Run: npm test-db for diagnosis');
    } else if (err.message.includes('Authentication failed')) {
        console.error('   → Check username/password in .env');
    } else if (err.message.includes('not authorized')) {
        console.error('   → Whitelist your IP in MongoDB Atlas');
    }
    
    console.error('\n📖 See TROUBLESHOOTING.md for detailed help\n');
    process.exit(1);
});

// User Schema
const userSchema = new mongoose.Schema({
    fullname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

// User Settings Schema
const userSettingsSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    publicMode: { type: Boolean, default: false },
    desktopNotification: { type: Boolean, default: false },
    focusedInbox: { type: Boolean, default: false },
    conversationView: { type: String, enum: ['newest-top', 'newest-bottom', 'off'], default: 'newest-top' },
    readingPanel: { type: String, enum: ['right', 'left', 'off'], default: 'right' },
    updatedAt: { type: Date, default: Date.now }
});

// Conversion History Schema
const conversionHistorySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['text-to-voice', 'voice-to-text'], required: true },
    input: { type: String, required: true },
    output: { type: String },
    timestamp: { type: Date, default: Date.now }
});

// Learning Progress Schema
const learningProgressSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    courseId: { type: String, required: true },
    courseName: { type: String, required: true },
    progress: { type: Number, default: 0, min: 0, max: 100 },
    completed: { type: Boolean, default: false },
    lastAccessed: { type: Date, default: Date.now },
    timeSpent: { type: Number, default: 0 } // in minutes
});

// Create models
const User = mongoose.model('User', userSchema);
const UserSettings = mongoose.model('UserSettings', userSettingsSchema);
const ConversionHistory = mongoose.model('ConversionHistory', conversionHistorySchema);
const LearningProgress = mongoose.model('LearningProgress', learningProgressSchema);

// ========== AUTHENTICATION ENDPOINTS ==========

// Signup endpoint
app.post('/api/signup', async (req, res) => {
    try {
        const { fullname, email, username, password } = req.body;

        // Validate input
        if (!fullname || !email || !username || !password) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Check if user exists
        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        });

        if (existingUser) {
            return res.status(400).json({ error: 'Username or email already exists' });
        }

        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create user
        const user = new User({
            fullname,
            email,
            username,
            password: hashedPassword
        });

        await user.save();

        // Create default settings for user
        const defaultSettings = new UserSettings({
            userId: user._id
        });
        await defaultSettings.save();

        res.status(201).json({
            message: 'User created successfully',
            userId: user._id
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ error: 'Server error during signup' });
    }
});

// Login endpoint
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }

        // Find user by username or email
        const user = await User.findOne({
            $or: [{ username }, { email: username }]
        });

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        res.status(200).json({
            message: 'Login successful',
            userId: user._id,
            username: user.username,
            fullname: user.fullname
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Server error during login' });
    }
});

// ========== USER SETTINGS ENDPOINTS ==========

// Get user settings
app.get('/api/settings/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        let settings = await UserSettings.findOne({ userId });

        if (!settings) {
            // Create default settings if they don't exist
            settings = new UserSettings({ userId });
            await settings.save();
        }

        res.json(settings);
    } catch (error) {
        console.error('Get settings error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update user settings
app.put('/api/settings/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const updates = req.body;
        updates.updatedAt = Date.now();

        const settings = await UserSettings.findOneAndUpdate(
            { userId },
            updates,
            { new: true, upsert: true }
        );

        res.json({ message: 'Settings updated successfully', settings });
    } catch (error) {
        console.error('Update settings error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// ========== CONVERSION HISTORY ENDPOINTS ==========

// Save conversion history
app.post('/api/conversions', async (req, res) => {
    try {
        const { userId, type, input, output } = req.body;

        if (!userId || !type || !input) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const conversion = new ConversionHistory({
            userId,
            type,
            input,
            output: output || ''
        });

        await conversion.save();
        res.status(201).json({ message: 'Conversion saved', conversion });
    } catch (error) {
        console.error('Save conversion error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get conversion history for a user
app.get('/api/conversions/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const { type, limit = 50 } = req.query;

        const query = { userId };
        if (type) {
            query.type = type;
        }

        const conversions = await ConversionHistory.find(query)
            .sort({ timestamp: -1 })
            .limit(parseInt(limit))
            .populate('userId', 'username');

        res.json(conversions);
    } catch (error) {
        console.error('Get conversions error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Delete conversion history
app.delete('/api/conversions/:conversionId', async (req, res) => {
    try {
        const { conversionId } = req.params;
        await ConversionHistory.findByIdAndDelete(conversionId);
        res.json({ message: 'Conversion deleted successfully' });
    } catch (error) {
        console.error('Delete conversion error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// ========== LEARNING PROGRESS ENDPOINTS ==========

// Get learning progress for a user
app.get('/api/learning-progress/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const progress = await LearningProgress.find({ userId })
            .sort({ lastAccessed: -1 });
        res.json(progress);
    } catch (error) {
        console.error('Get learning progress error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update learning progress
app.post('/api/learning-progress', async (req, res) => {
    try {
        const { userId, courseId, courseName, progress, completed, timeSpent } = req.body;

        if (!userId || !courseId || !courseName) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const learningProgress = await LearningProgress.findOneAndUpdate(
            { userId, courseId },
            {
                userId,
                courseId,
                courseName,
                progress: progress || 0,
                completed: completed || false,
                timeSpent: timeSpent || 0,
                lastAccessed: Date.now()
            },
            { new: true, upsert: true }
        );

        res.json({ message: 'Progress updated', learningProgress });
    } catch (error) {
        console.error('Update learning progress error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// ========== USER PROFILE ENDPOINTS ==========

// Get user profile
app.get('/api/user/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await User.findById(userId).select('-password');
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
