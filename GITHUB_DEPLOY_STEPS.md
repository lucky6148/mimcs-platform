# Quick GitHub & Deployment Steps

## 🔥 Quick Start (5 Minutes)

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `mimcs-platform` (or your choice)
3. **Make it PUBLIC or PRIVATE** (your choice)
4. **Don't** check any boxes (no README, no .gitignore)
5. Click **Create Repository**

### Step 2: Push Code to GitHub

Copy your repository URL (shown after creating repo) and run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

**Replace** `YOUR_USERNAME/YOUR_REPO_NAME` with your actual GitHub URL!

### Step 3: Setup MongoDB Atlas (2 minutes)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Click **Create a FREE cluster**
3. Choose **AWS** → **Free Tier** → Click **Create**
4. While it's creating:
   - Click **Database Access** → **Add New Database User**
   - Username: `mimcsuser`
   - Password: Click **Autogenerate Secure Password** (COPY THIS!)
   - Click **Add User**
5. Click **Network Access** → **Add IP Address** → **Allow Access from Anywhere** (`0.0.0.0/0`)
6. Click **Databases** → **Connect** → **Connect your application**
7. Copy the connection string (looks like: `mongodb+srv://mimcsuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)
8. **Replace** `<password>` with your actual password
9. **Add database name** before the `?`: `mongodb+srv://mimcsuser:password@cluster0.xxxxx.mongodb.net/mimcsDB?retryWrites=true&w=majority`

### Step 4: Deploy on Render (3 minutes)

1. Go to https://render.com
2. Click **Get Started for Free** → **Sign up with GitHub**
3. Click **New +** → **Web Service**
4. Click **Connect** next to your GitHub repository
5. Fill in:
   - **Name**: `mimcs-platform` (or your choice)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`
6. Click **Advanced** → **Add Environment Variable**:
   ```
   MONGODB_URI = mongodb+srv://mimcsuser:password@cluster0.xxxxx.mongodb.net/mimcsDB?retryWrites=true&w=majority
   ```
   (Use YOUR connection string!)
7. Add another variable:
   ```
   NODE_ENV = production
   ```
8. Click **Create Web Service**
9. Wait 2-5 minutes for deployment
10. Your app will be live at: `https://mimcs-platform.onrender.com` (or your chosen name)

## 🎉 Done!

Your app is now:
- ✅ On GitHub: `https://github.com/YOUR_USERNAME/YOUR_REPO_NAME`
- ✅ Deployed: `https://YOUR_APP_NAME.onrender.com`

## Testing Your Deployment

1. Visit: `https://YOUR_APP_NAME.onrender.com/Open.html`
2. Try signing up with a new account
3. Check if login works

## Important Notes

⚠️ **Free Tier Sleep**: Render free tier sleeps after 15 minutes of inactivity. First request takes ~30 seconds to wake up.

💡 **MongoDB Connection String**: Keep this SECRET! Never commit it to GitHub.

## Troubleshooting

### If deployment fails:
1. Check **Logs** in Render dashboard
2. Make sure MongoDB connection string is correct
3. Make sure you whitelisted `0.0.0.0/0` in MongoDB Atlas

### If you get "Cannot connect to database":
- Check MongoDB Atlas → Network Access → Is `0.0.0.0/0` allowed?
- Check if password in connection string has special characters (URL encode them)

## Need Help?

Check `DEPLOYMENT.md` for detailed guide and alternatives (Railway, Vercel, etc.)
