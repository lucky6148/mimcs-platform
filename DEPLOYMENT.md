# Deployment Guide for MIMCS Platform

## Prerequisites
- GitHub account
- MongoDB Atlas account (free tier available)

## 1. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist IP: `0.0.0.0/0` (allow all IPs for deployment)
5. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/dbname`)

## 2. Deployment on Render (Recommended)

### Steps:

1. **Go to [render.com](https://render.com)** and sign up/login with GitHub

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `mimcs-platform` repository

3. **Configure Service**
   - **Name**: `mimcs-platform`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

4. **Add Environment Variables**
   Click "Advanced" → "Add Environment Variable":
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   PORT=10000
   NODE_ENV=production
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (takes 2-5 minutes)
   - Your app will be live at: `https://mimcs-platform.onrender.com`

## 3. Alternative: Railway

1. Go to [railway.app](https://railway.app)
2. Sign in with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables:
   - `MONGODB_URI`
   - `PORT`
   - `NODE_ENV=production`
6. Deploy!

## 4. Alternative: Vercel (for frontend-heavy apps)

If you want to deploy just the frontend:
```bash
npm install -g vercel
vercel
```

## Environment Variables Needed

Make sure to set these in your deployment platform:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mimcs
PORT=10000
NODE_ENV=production
```

## Testing Your Deployment

After deployment:
1. Visit your deployment URL
2. Test the login functionality
3. Check MongoDB Atlas to see if data is being stored

## Troubleshooting

- **503 Error**: Check if MongoDB connection string is correct
- **App not starting**: Check logs in your deployment platform
- **CORS issues**: Make sure your frontend URL is allowed in CORS settings in `server.js`

## Free Tier Limitations

- **Render**: App sleeps after 15 min of inactivity (takes 30s to wake up)
- **Railway**: $5 free credit/month
- **MongoDB Atlas**: 512 MB storage on free tier
