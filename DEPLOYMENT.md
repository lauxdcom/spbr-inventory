# Deployment Guide

This guide will help you deploy your inventory counter application to various hosting platforms.

## 🚀 **Recommended: Vercel (Easiest)**

### Step 1: Prepare Your Repository
1. Push your code to GitHub
2. Make sure your `.env` file is in `.gitignore` (it should be)

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click "New Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Node.js
   - **Build Command**: `npm install`
   - **Output Directory**: Leave empty
   - **Install Command**: `npm install`
   - **Root Directory**: Leave empty

### Step 3: Set Environment Variables
In your Vercel project dashboard:
1. Go to Settings → Environment Variables
2. Add these variables:
   ```
   SPREADSHEET_ID=your_spreadsheet_id_here
   GOOGLE_SERVICE_ACCOUNT_CREDENTIALS={"type":"service_account","project_id":"...","private_key_id":"...","private_key":"...","client_email":"...","client_id":"...","auth_uri":"...","token_uri":"...","auth_provider_x509_cert_url":"...","client_x509_cert_url":"..."}
   ```

### Step 4: Deploy
Click "Deploy" and wait for the build to complete!

## 🌐 **Alternative: Railway**

### Step 1: Prepare Your Repository
1. Push your code to GitHub

### Step 2: Deploy to Railway
1. Go to [railway.app](https://railway.app) and sign up with GitHub
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway will auto-detect it's a Node.js app

### Step 3: Set Environment Variables
In your Railway project dashboard:
1. Go to Variables tab
2. Add these variables:
   ```
   SPREADSHEET_ID=your_spreadsheet_id_here
   GOOGLE_SERVICE_ACCOUNT_CREDENTIALS={"type":"service_account",...}
   ```

### Step 4: Deploy
Railway will automatically deploy your app!

## 🎯 **Alternative: Render**

### Step 1: Prepare Your Repository
1. Push your code to GitHub

### Step 2: Deploy to Render
1. Go to [render.com](https://render.com) and sign up with GitHub
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: inventory-counter
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

### Step 3: Set Environment Variables
In your Render service dashboard:
1. Go to Environment tab
2. Add these variables:
   ```
   SPREADSHEET_ID=your_spreadsheet_id_here
   GOOGLE_SERVICE_ACCOUNT_CREDENTIALS={"type":"service_account",...}
   ```

### Step 4: Deploy
Click "Create Web Service" and wait for deployment!

## 🔧 **Getting Your Service Account Credentials**

For hosting platforms, you'll need to convert your `credentials.json` file to an environment variable:

### Option 1: Manual Conversion
1. Open your `credentials.json` file
2. Copy the entire content
3. Paste it as the value for `GOOGLE_SERVICE_ACCOUNT_CREDENTIALS` environment variable

### Option 2: Use a Script
Run this command to convert your credentials:
```bash
node -e "console.log(JSON.stringify(require('./credentials.json')))"
```

## 📋 **Environment Variables Summary**

You'll need to set these environment variables on your hosting platform:

| Variable | Description | Example |
|----------|-------------|---------|
| `SPREADSHEET_ID` | Your Google Sheets ID | `1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms` |
| `GOOGLE_SERVICE_ACCOUNT_CREDENTIALS` | Your service account JSON (as string) | `{"type":"service_account",...}` |

## 🔒 **Security Notes**

1. **Never commit credentials to Git** - Your `.gitignore` should exclude:
   - `.env` files
   - `credentials.json`
   - Any other credential files

2. **Use environment variables** - All hosting platforms support this

3. **Rotate credentials regularly** - Update your service account keys periodically

## 🌍 **Custom Domain (Optional)**

Most hosting platforms allow you to add a custom domain:
- **Vercel**: Settings → Domains
- **Railway**: Settings → Domains
- **Render**: Settings → Custom Domains

## 📊 **Monitoring**

After deployment, you can monitor your app:
- **Vercel**: Built-in analytics and logs
- **Railway**: Real-time logs and metrics
- **Render**: Logs and uptime monitoring

## 🆘 **Troubleshooting**

### Common Issues:

1. **"Failed to fetch items"**
   - Check your `SPREADSHEET_ID` is correct
   - Verify your service account has access to the spreadsheet

2. **"Invalid credentials"**
   - Make sure `GOOGLE_SERVICE_ACCOUNT_CREDENTIALS` is properly formatted
   - Check that the JSON is valid

3. **"Build failed"**
   - Ensure all dependencies are in `package.json`
   - Check that Node.js version is compatible (>=14)

### Getting Help:
- Check the hosting platform's logs
- Verify environment variables are set correctly
- Test locally first with `npm start`

## 🎉 **Success!**

Once deployed, your inventory counter will be available at:
- **Vercel**: `https://your-project.vercel.app`
- **Railway**: `https://your-project.railway.app`
- **Render**: `https://your-project.onrender.com`

Your employees can now access the inventory counter from anywhere! 