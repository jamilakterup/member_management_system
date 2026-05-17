# Quick Start Guide

Get up and running with District Management Portal in 5 minutes!

## Option 1: Run Locally (Development)

### Requirements
- Node.js 18+ installed
- MongoDB running locally (or MongoDB Atlas account)

### Setup (5 minutes)

```bash
# 1. Clone/navigate to project
cd district-management-portal

# 2. Install dependencies
pnpm install

# 3. Create environment file
cp .env.example .env.local

# 4. Configure .env.local
# Edit these lines:
# MONGODB_URI=mongodb://localhost:27017/district-portal
# (or use MongoDB Atlas connection string)

# 5. Start dev server
pnpm dev
```

### First Login

Open http://localhost:3000

If you haven't seeded data yet:

```bash
# In another terminal:
node scripts/seed.js
```

Then login with:
- **Email:** admin@example.com
- **Password:** Admin@123

---

## Option 2: Deploy to Vercel (Production)

### Requirements
- GitHub account
- MongoDB Atlas account (free)
- Vercel account (free)

### Deploy (5 minutes)

#### Step 1: Push to GitHub
```bash
git add .
git commit -m "District Portal ready for deployment"
git push origin main
```

#### Step 2: Connect Vercel
1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub repository
4. Click "Import"

#### Step 3: Set Environment Variables
In Vercel dashboard, add these variables:

```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/district_portal
NEXTAUTH_SECRET=(run: openssl rand -base64 32)
NEXTAUTH_URL=https://your-domain.vercel.app
```

Optional:
```
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your-email@gmail.com
EMAIL_SERVER_PASSWORD=app-password
EMAIL_FROM=noreply@districtportal.com
```

#### Step 4: Click Deploy
- Vercel builds automatically
- Your app is live in ~2 minutes!
- URL: `https://your-project.vercel.app`

#### Step 5: Seed Data
- Via MongoDB Atlas UI (manual), or
- Run locally: `node scripts/seed.js` (pushes to cloud MongoDB)

---

## How to Use

### Login
- Email: admin@example.com
- Password: Admin@123

### Create a Contact
1. Click **Contacts** in sidebar
2. Click **Add Contact**
3. Fill in details
4. Click **Save Contact**

### Create a Task
1. Click **Tasks**
2. Click **Create Task**
3. Select contact, set dates
4. Click **Save**

### Track Follow-ups
1. Click **Follow-ups**
2. Click task to add notes
3. Set next follow-up date
4. Mark done when complete

### Generate View Token
1. Click **Settings**
2. Click **Generate New Token**
3. Copy the token
4. Share with user
5. User goes to /token-login
6. Token valid for 1 hour

---

## Key Files to Know

| File | Purpose |
|------|---------|
| `/lib/models.ts` | Database schemas |
| `/lib/auth.ts` | Authentication setup |
| `/app/api/` | API endpoints |
| `/app/dashboard/` | Admin pages |
| `/app/login/` | Login page |
| `.env.local` | Configuration |
| `README.md` | Full documentation |
| `DEPLOY.md` | Deployment guide |

---

## Troubleshooting

### Server won't start
```bash
# Kill port 3000
lsof -ti:3000 | xargs kill -9

# Start again
pnpm dev
```

### MongoDB connection error
- Check .env.local has MONGODB_URI
- Verify MongoDB is running
- Or update to MongoDB Atlas connection string

### Forgot password?
- Use /forgot-password page
- Or reset via MongoDB directly
- Or generate new admin via seed script

### Token expired?
- Generate new token in Settings
- Tokens valid for 1 hour
- Time shown on view page

---

## What's Included

✅ Hierarchical admin system
✅ Contact management
✅ Task tracking
✅ Follow-up scheduling
✅ Notifications
✅ View-only access tokens
✅ Email password reset ready
✅ Photo upload ready
✅ Responsive design
✅ Mobile-friendly UI
✅ Production-ready code
✅ Full TypeScript support

---

## Next Steps

1. **Customize**
   - Update brand name in sidebar
   - Change colors in globals.css
   - Customize dashboard layout

2. **Configure Email** (Optional)
   - Set up Gmail app password
   - Add email config to .env
   - Password reset emails will work

3. **Enable Photo Uploads** (Optional)
   - Get Vercel Blob token
   - Add to .env.local
   - Upload photos for contacts

4. **Add Users**
   - Register new admins via API
   - Or manually in MongoDB
   - Set their admin level

5. **Monitor**
   - Check Vercel analytics
   - Monitor MongoDB usage
   - Track user activity

---

## Support Resources

- **Full Docs:** See README.md
- **Deployment:** See DEPLOY.md
- **Project Summary:** See SUMMARY.md
- **Code Comments:** Check API routes
- **TypeScript:** Full type safety throughout

---

## Commands Cheat Sheet

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm lint             # Check code quality
pnpm format           # Format code

# Database
node scripts/seed.js  # Seed demo data
node scripts/reset.js # Reset database (create if exists)

# Git
git status            # Check changes
git add .             # Stage all
git commit -m "msg"   # Commit
git push              # Push to GitHub
```

---

## That's It!

You now have a fully functional District Management Portal. Customize it, deploy it, and manage your districts! 🚀

**Questions?** Check README.md for detailed documentation.

**Ready to deploy?** Follow DEPLOY.md for step-by-step Vercel setup.

**Need help?** Review the code - it's well-commented and fully typed!

Enjoy! 😊
