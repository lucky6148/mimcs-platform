// Database Connection Test Script
require('dotenv').config();
const mongoose = require('mongoose');

console.log('=================================');
console.log('🔍 Database Connection Test');
console.log('=================================\n');

// Check if .env file exists
const fs = require('fs');
const envExists = fs.existsSync('.env');

if (envExists) {
    console.log('✅ .env file found');
} else {
    console.log('⚠️  .env file NOT found - using default connection');
    console.log('   Create a .env file with: MONGODB_URI=your-connection-string\n');
}

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mimicsDB';

console.log('📡 Attempting to connect to:');
console.log('   ' + MONGODB_URI.replace(/:[^:@]+@/, ':****@') + '\n'); // Hide password

console.log('⏳ Connecting...\n');

mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000 // 5 second timeout
})
.then(() => {
    console.log('✅ SUCCESS! MongoDB Connected!');
    console.log('✅ Database is ready to use\n');
    console.log('=================================');
    console.log('You can now start your server:');
    console.log('   npm start');
    console.log('=================================');
    process.exit(0);
})
.catch(err => {
    console.log('❌ CONNECTION FAILED!\n');
    console.log('Error:', err.message);
    console.log('\n=================================');
    console.log('🔧 Troubleshooting:');
    console.log('=================================');
    
    if (err.message.includes('ECONNREFUSED')) {
        console.log('\n❌ Problem: MongoDB is not running locally');
        console.log('   Solutions:');
        console.log('   1. Install MongoDB Community Server');
        console.log('   2. Start MongoDB service: net start MongoDB');
        console.log('   3. OR use MongoDB Atlas (cloud):');
        console.log('      - Create cluster at https://cloud.mongodb.com');
        console.log('      - Get connection string');
        console.log('      - Add to .env file');
    } 
    else if (err.message.includes('Authentication failed')) {
        console.log('\n❌ Problem: Wrong username or password');
        console.log('   Solution: Check your .env file credentials');
    }
    else if (err.message.includes('not authorized')) {
        console.log('\n❌ Problem: IP address not whitelisted');
        console.log('   Solution: Add your IP in MongoDB Atlas → Network Access');
    }
    else {
        console.log('\n❌ Unknown error. Check:');
        console.log('   1. Internet connection');
        console.log('   2. MongoDB Atlas cluster is running');
        console.log('   3. Connection string format in .env');
    }
    
    console.log('\n📖 Read TROUBLESHOOTING.md for detailed help');
    console.log('=================================\n');
    process.exit(1);
});
