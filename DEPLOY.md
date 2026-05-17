# Deployment Guide

This guide will help you deploy the District Management Portal to Vercel in minutes.

## Prerequisites

- GitHub account
- MongoDB Atlas account (free tier available)
- Vercel account (free tier available)

## Step 1: Push Code to GitHub

1. **Create a GitHub repository**
   - Go to https://github.com/new
   - Create a new repository named `district-portal`
   - Choose "Public" or "Private"

2. **Push your code**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: District Management Portal"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/district-portal.git
   git push -u origin main
   ```

## Step 2: Set Up MongoDB Atlas

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Click "Try Free"
   - Sign up for account

2. **Create a Cluster**
   - Click "Create" in the Deployments section
   - Choose "Free" tier (M0)
   - Select your region
   - Name your cluster "district-portal"
   - Click "Create"

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: `portal_admin`
   - Password: (generate strong password)
   - Click "Add User"

4. **Get Connection String**
   - Click "Databases"
   - Click "Connect" on your cluster
   - Choose "Drivers"
   - Copy the MongoDB connection string (Node.js)
   - Replace `<password>` with your password and `myFirstDatabase` with `district_portal`

   Example:
   ```
   mongodb+srv://portal_admin:PASSWORD@cluster0.xxxxx.mongodb.net/district_portal?retryWrites=true&w=majority
   ```

## Step 3: Deploy to Vercel

1. **Connect to Vercel**
   - Go to https://vercel.com/new
   - Click "Import Git Repository"
   - Paste your GitHub repository URL
   - Click "Import"

2. **Configure Environment Variables**
   - In the "Environment Variables" section, add:

   ```
   MONGODB_URI=mongodb+srv://portal_admin:PASSWORD@cluster0.xxxxx.mongodb.net/district_portal?retryWrites=true&w=majority
   
   NEXTAUTH_SECRET=(generate with: openssl rand -base64 32)
   
   NEXTAUTH_URL=https://YOUR_PROJECT_NAME.vercel.app
   
   EMAIL_SERVER_HOST=smtp.gmail.com
   EMAIL_SERVER_PORT=587
   EMAIL_SERVER_USER=your-email@gmail.com
   EMAIL_SERVER_PASSWORD=your-app-password
   EMAIL_FROM=noreply@districtportal.com
   ```

   **Note:** Leave `BLOB_READ_WRITE_TOKEN` empty (optional feature)

3. **Generate NEXTAUTH_SECRET**
   ```bash
   openssl rand -base64 32
   ```
   Copy the output and paste into the NEXTAUTH_SECRET field.

4. **Click "Deploy"**
   - Vercel will build and deploy your app
   - Wait for deployment to complete
   - Your app URL will be shown

## Step 4: Create MongoDB Whitelist Entry

1. **Add Vercel IP to MongoDB Atlas**
   - Go to MongoDB Atlas → Network Access
   - Click "Add IP Address"
   - Select "Allow access from anywhere" (or specific Vercel IPs)
   - Click "Confirm"

2. **Test Connection**
   - Visit your Vercel app URL
   - Try to login (it should connect to MongoDB)

## Step 5: Seed Demo Data

1. **Via MongoDB Atlas**
   - Go to MongoDB Atlas → Collections
   - Insert a test user manually:
   ```json
   {
     "name": "District Admin",
     "email": "admin@example.com",
     "phone": "+8801700000000",
     "address": "District Office",
     "role": "admin",
     "adminLevel": "district",
     "password": "$2a$10/hashed_password_here",
     "status": "active",
     "createdAt": new Date(),
     "updatedAt": new Date()
   }
   ```

2. **Or Run Seed Script Locally**
   - Run locally: `node scripts/seed.js`
   - This populates sample data
   - Deploy to MongoDB Atlas

## Step 6: Email Configuration (Optional)

To enable password reset emails:

1. **Gmail Setup**
   - Go to https://myaccount.google.com/apppasswords
   - Generate an "App Password"
   - Use this as `EMAIL_SERVER_PASSWORD` in Vercel

2. **Update Vercel Environment Variables**
   - Add or update email variables
   - Deploy again (auto-redeploy)

## Step 7: Verify Deployment

1. **Visit Your Live App**
   - Go to https://YOUR_PROJECT_NAME.vercel.app
   - Should see login page

2. **Test Login**
   - Email: admin@example.com
   - Password: Admin@123

3. **Test Features**
   - Create a contact
   - Create a task
   - Generate a token
   - Test follow-ups

## Step 8: Custom Domain (Optional)

1. **Add Domain to Vercel**
   - In Vercel dashboard → Settings → Domains
   - Enter your domain
   - Update DNS records as instructed
   - SSL certificate auto-generated

## Troubleshooting

### MongoDB Connection Error
- Check connection string in environment variables
- Verify MongoDB Atlas IP whitelist
- Test connection string locally first

### Login Not Working
- Verify MONGODB_URI is correct
- Check that admin user exists in database
- Clear browser cache and try again

### Password Reset Not Sending
- Enable 2FA on Gmail
- Generate app-specific password
- Update EMAIL_SERVER_PASSWORD

### Build Failures
- Check build logs in Vercel dashboard
- Verify all environment variables are set
- Try redeploying

## Production Checklist

- [ ] MongoDB Atlas cluster is live
- [ ] Environment variables all set in Vercel
- [ ] Admin user created in database
- [ ] SSL certificate active
- [ ] Email sending configured
- [ ] Test login works
- [ ] Test create contact works
- [ ] Test generate token works
- [ ] Backup MongoDB regularly
- [ ] Monitor app performance

## Monitoring

1. **Vercel Analytics**
   - Dashboard → Analytics
   - Monitor API calls and errors
   - Check response times

2. **MongoDB Atlas**
   - Check cluster metrics
   - Monitor connection pooling
   - Track storage usage

3. **Error Tracking** (Optional)
   - Integrate Sentry or similar
   - Monitor errors in production
   - Get alerts for critical issues

## Scaling

As your app grows:

1. **MongoDB**
   - Upgrade from M0 (free) to M2/M5 clusters
   - Enable sharding for large datasets
   - Set up automated backups

2. **Vercel**
   - Monitoring is automatic
   - Auto-scales with traffic
   - No additional configuration needed

## Support

For deployment issues:
1. Check Vercel deployment logs
2. Verify MongoDB connection
3. Check environment variables
4. Review this guide again
5. Contact support

---

**Your app is now live and ready for use!** 🚀
