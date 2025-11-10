// DEMO SERVER - Works without database for quick review/demo
// Use this if you need to show your project quickly without setting up MongoDB

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(bodyParser.json());
app.use(cors());
app.use(express.static(__dirname));

console.log('\n=================================');
console.log('🚀 DEMO MODE - No Database Required');
console.log('=================================\n');
console.log('⚠️  This is for DEMO/REVIEW only');
console.log('   Data will NOT be saved!\n');

// In-memory storage for demo
let users = [];
let settings = [];
let conversions = [];
let learningProgress = [];

// Signup endpoint (demo)
app.post('/api/signup', (req, res) => {
    const { fullname, email, username, password } = req.body;
    
    if (!fullname || !email || !username || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    
    const existingUser = users.find(u => u.username === username || u.email === email);
    if (existingUser) {
        return res.status(400).json({ error: 'Username or email already exists' });
    }
    
    const userId = 'user_' + Date.now();
    users.push({ userId, fullname, email, username, password });
    
    console.log('✅ Demo signup:', username);
    
    res.status(201).json({
        message: 'User created successfully (DEMO)',
        userId
    });
});

// Login endpoint (demo)
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }
    
    const user = users.find(u => 
        (u.username === username || u.email === username) && u.password === password
    );
    
    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    console.log('✅ Demo login:', username);
    
    res.status(200).json({
        message: 'Login successful (DEMO)',
        userId: user.userId,
        username: user.username,
        fullname: user.fullname
    });
});

// Get user settings
app.get('/api/settings/:userId', (req, res) => {
    const { userId } = req.params;
    let userSettings = settings.find(s => s.userId === userId);
    
    if (!userSettings) {
        userSettings = {
            userId,
            publicMode: false,
            desktopNotification: false,
            focusedInbox: false,
            conversationView: 'newest-top',
            readingPanel: 'right'
        };
        settings.push(userSettings);
    }
    
    res.json(userSettings);
});

// Update user settings
app.put('/api/settings/:userId', (req, res) => {
    const { userId } = req.params;
    const updates = req.body;
    
    let userSettings = settings.find(s => s.userId === userId);
    if (userSettings) {
        Object.assign(userSettings, updates);
    } else {
        userSettings = { userId, ...updates };
        settings.push(userSettings);
    }
    
    res.json({ message: 'Settings updated (DEMO)', settings: userSettings });
});

// Save conversion
app.post('/api/conversions', (req, res) => {
    const { userId, type, input, output } = req.body;
    
    const conversion = {
        id: 'conv_' + Date.now(),
        userId,
        type,
        input,
        output,
        timestamp: new Date()
    };
    
    conversions.push(conversion);
    res.status(201).json({ message: 'Conversion saved (DEMO)', conversion });
});

// Get conversions
app.get('/api/conversions/:userId', (req, res) => {
    const { userId } = req.params;
    const userConversions = conversions.filter(c => c.userId === userId);
    res.json(userConversions);
});

// Delete conversion
app.delete('/api/conversions/:conversionId', (req, res) => {
    const { conversionId } = req.params;
    conversions = conversions.filter(c => c.id !== conversionId);
    res.json({ message: 'Conversion deleted (DEMO)' });
});

// Get learning progress
app.get('/api/learning-progress/:userId', (req, res) => {
    const { userId } = req.params;
    const userProgress = learningProgress.filter(p => p.userId === userId);
    res.json(userProgress);
});

// Update learning progress
app.post('/api/learning-progress', (req, res) => {
    const { userId, courseId, courseName, progress, completed, timeSpent } = req.body;
    
    let courseProgress = learningProgress.find(p => 
        p.userId === userId && p.courseId === courseId
    );
    
    if (courseProgress) {
        courseProgress.progress = progress || 0;
        courseProgress.completed = completed || false;
        courseProgress.timeSpent = timeSpent || 0;
        courseProgress.lastAccessed = new Date();
    } else {
        courseProgress = {
            userId,
            courseId,
            courseName,
            progress: progress || 0,
            completed: completed || false,
            timeSpent: timeSpent || 0,
            lastAccessed: new Date()
        };
        learningProgress.push(courseProgress);
    }
    
    res.json({ message: 'Progress updated (DEMO)', learningProgress: courseProgress });
});

// Get user profile
app.get('/api/user/:userId', (req, res) => {
    const { userId } = req.params;
    const user = users.find(u => u.userId === userId);
    
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({
        userId: user.userId,
        fullname: user.fullname,
        email: user.email,
        username: user.username
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log('✅ Demo server running on port ' + PORT);
    console.log('📱 Open: http://localhost:' + PORT + '/Open.html');
    console.log('\n⚠️  Remember: This is DEMO MODE');
    console.log('   Data is stored in memory only');
    console.log('   Will be lost when server restarts\n');
    console.log('=================================\n');
});
