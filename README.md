# Mimcs Platform

A platform for accessible communication and learning, designed to help people with hearing and speech impairments communicate effectively and learn Indian Sign Language.

## Features

- **User Authentication**: Secure signup and login with password hashing
- **Text-to-Voice Conversion**: Convert text to speech
- **Voice-to-Text Conversion**: Convert speech to text
- **Learning Platform**: Track learning progress for Indian Sign Language courses
- **User Settings**: Customizable settings for personalized experience
- **Conversion History**: Save and retrieve conversion history

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher) - Local installation or MongoDB Atlas account
- npm or yarn package manager

## Installation

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up MongoDB**:
   - **Option 1: Local MongoDB**
     - Install MongoDB locally from [mongodb.com](https://www.mongodb.com/try/download/community)
     - Start MongoDB service:
       ```bash
       # On Windows
       net start MongoDB
       
       # On macOS/Linux
       sudo systemctl start mongod
       ```
   
   - **Option 2: MongoDB Atlas (Cloud)**
     - Create a free account at [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)
     - Create a new cluster
     - Get your connection string
     - Update the `MONGODB_URI` in `.env` file

4. **Configure environment variables**:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Update `.env` with your MongoDB connection string:
     ```
     MONGODB_URI=mongodb://localhost:27017/mimcsDB
     PORT=5000
     ```

## Running the Application

1. **Start the server**:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

2. **Open the application**:
   - Open `Open.html` in your web browser
   - Or serve the files using a local server

## Database Schema

### Users Collection
- `fullname`: User's full name
- `email`: User's email (unique)
- `username`: Username (unique)
- `password`: Hashed password
- `createdAt`: Account creation date

### User Settings Collection
- `userId`: Reference to user
- `publicMode`: Public mode toggle
- `desktopNotification`: Desktop notification toggle
- `focusedInbox`: Focused inbox toggle
- `conversationView`: Conversation view preference
- `readingPanel`: Reading panel preference
- `updatedAt`: Last update timestamp

### Conversion History Collection
- `userId`: Reference to user
- `type`: Type of conversion (text-to-voice or voice-to-text)
- `input`: Input text or audio transcript
- `output`: Output text or audio
- `timestamp`: Conversion timestamp

### Learning Progress Collection
- `userId`: Reference to user
- `courseId`: Course identifier
- `courseName`: Course name
- `progress`: Progress percentage (0-100)
- `completed`: Completion status
- `lastAccessed`: Last access timestamp
- `timeSpent`: Time spent in minutes

## API Endpoints

### Authentication
- `POST /api/signup` - Create a new user account
- `POST /api/login` - Login user

### User Settings
- `GET /api/settings/:userId` - Get user settings
- `PUT /api/settings/:userId` - Update user settings

### Conversion History
- `POST /api/conversions` - Save conversion history
- `GET /api/conversions/:userId` - Get user's conversion history
- `DELETE /api/conversions/:conversionId` - Delete a conversion

### Learning Progress
- `GET /api/learning-progress/:userId` - Get user's learning progress
- `POST /api/learning-progress` - Update learning progress

### User Profile
- `GET /api/user/:userId` - Get user profile

## Security Features

- Passwords are hashed using bcrypt with salt rounds of 10
- Input validation on all endpoints
- Error handling and proper HTTP status codes
- CORS enabled for cross-origin requests

## Project Structure

```
.
├── server.js              # Express server and API endpoints
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables (not in git)
├── .env.example           # Example environment variables
├── Open.html              # Welcome page
├── Main.html              # Main application page
├── login.html             # Login page
├── login2.html            # Signup page
├── stg.html               # Settings page
├── Main.js                # Frontend JavaScript
├── Main.css               # Main stylesheet
├── Open.css               # Welcome page styles
└── stg.css                # Settings page styles
```

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod --version`
- Check if the port 27017 is not blocked
- Verify the connection string in `.env` file
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change the `PORT` in `.env` file
- Or stop the process using port 5000

### Module Not Found Errors
- Run `npm install` to install all dependencies
- Check if `node_modules` folder exists

## Future Enhancements

- JWT authentication for secure sessions
- Real-time notifications
- File upload for audio/video
- Advanced analytics and reporting
- Social features and community

## License

ISC

## Support

For issues and questions, please contact the development team.

