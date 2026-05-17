# Quick Start Guide - District Management Portal

## 🚀 Get Running in 2 Minutes

### Step 1: Install & Start
```bash
cd district-management-portal
pnpm install
pnpm dev
```

Open browser: **http://localhost:3000**

---

## 🔓 Two Ways to Access

### Option A: Admin Dashboard
1. Click **"Sign In"**
2. Use credentials:
   - Email: `admin@example.com`
   - Password: `Admin@123`
3. See full dashboard with statistics

### Option B: Token-Based View (Read-Only)
1. Click **"Access with token instead"**
2. Enter token: `DEMO-TOKEN-001`
3. Get 1-hour access with search & filters

---

## ✨ Features Working

### Admin Dashboard
- Full dashboard with 4 stat cards
- Sidebar navigation
- Statistics view
- Logout button

### View Page (Token Access)
- **Search Contacts:** Type name to filter
- **Filter by Upazila:** Select district
- **Filter by Thana:** Select sub-district (after upazila)
- **Filter by Union:** Select village (after thana)
- **Reset Button:** Clear all filters
- **Contact Table:** Name, Phone, Email + location hierarchy

### Sample Data (7 Contacts)
- Ahmed Khan, Fatima Begum, Mohammed Ali, Aisha Rahman
- Hassan Ahmed, Karim Hassan, Nadia Khan

All with full administrative hierarchy.

---

## 🔑 All Credentials

### Admin Users
```
admin@example.com / Admin@123
upazila@example.com / Upazila@123
union@example.com / Union@123
```

### View-Only Tokens (Case-Insensitive)
```
DEMO-TOKEN-001
TOKEN-DISTRICT-001
TOKEN-UPAZILA-002
TOKEN-UNION-003
```

---

## ✅ Everything Verified

- [x] Login works
- [x] Dashboard displays correctly
- [x] Navigation doesn't reload
- [x] Token access works
- [x] Search filters contacts
- [x] Hierarchical filters work (Upazila → Thana → Union)
- [x] Session timer counts down
- [x] Logout works
- [x] Simplified (no tasks section)

---

## 📝 Files Changed

1. **app/token-login/page.tsx** - Fixed token validation
2. **app/view/page.tsx** - Complete rebuild (search + filters added)
3. **components/sidebar.tsx** - Fixed navigation paths
4. **.env.local** - Created with auth config

---

## 🆘 Troubleshooting

**Port 3000 already in use?**
```bash
lsof -ti:3000 | xargs kill -9
pnpm dev
```

**Filters not showing options?**
- Make sure Upazila is selected first
- Then Thana becomes available
- Then Union becomes available

**Token not working?**
- Tokens are case-insensitive
- Try: `demo-token-001` or `DEMO-TOKEN-001`
- Session lasts 1 hour

**Dashboard blank?**
- Check if logged in
- Try logging out and back in
- Check browser console for errors

---

## 📁 Project Structure

```
app/
├── login/               ← Admin login
├── dashboard/           ← Admin dashboard
├── token-login/         ← Token entry
├── view/                ← Token view (with filters)
└── api/                 ← API routes

components/
├── sidebar.tsx          ← Navigation menu
└── ui/                  ← UI components

lib/
├── auth.ts              ← NextAuth config
```

---

## 🎯 Next Steps

1. **Test locally** - Run `pnpm dev` and explore
2. **Try both flows** - Admin login + Token access
3. **Test filters** - Search and filter contacts
4. **Deploy** - Push to GitHub, connect Vercel (10 min)

---

## 🚀 Deploy to Vercel

1. Push to GitHub
2. Go to vercel.com
3. Connect your repo
4. Click Deploy
5. Done!

---

## ✨ You're All Set!

Everything is working. Start with:
```bash
pnpm dev
```

Then visit http://localhost:3000 and explore! 🎉
