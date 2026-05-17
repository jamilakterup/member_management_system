# Local Setup & Development Guide

## Quick Start (2 Minutes)

### Prerequisites
- Node.js 18+ installed
- pnpm package manager (`npm install -g pnpm`)

### Setup Steps

```bash
# 1. Extract the project
cd district-management-portal

# 2. Install dependencies
pnpm install

# 3. Start development server
pnpm dev

# 4. Open http://localhost:3000 in your browser
```

## Demo Credentials

### Admin Logins
| Role | Email | Password |
|------|-------|----------|
| District Admin | admin@example.com | Admin@123 |
| Upazila Officer | upazila@example.com | Upazila@123 |
| Union Officer | union@example.com | Union@123 |

### View-Only Tokens
Use any of these tokens to access the view page with search/filter:
- `DEMO-TOKEN-001`
- `TOKEN-DISTRICT-001`
- `TOKEN-UPAZILA-002`
- `TOKEN-UNION-003`

## What's Fixed

✅ **Dashboard Navigation Fixed**
- Fixed sidebar menu links to use correct `/dashboard/*` paths
- Back button now works properly
- No more infinite redirects

✅ **Token-Based View System**
- Improved token validation (case-insensitive)
- Better error handling
- Proper session tracking

✅ **Search & Filter Features**
- Search contacts by name
- Filter by Upazila → Thana → Union (hierarchical)
- Reset filters button
- Live results update
- Shows total contacts and filtered count

✅ **Contact Information**
- Display name, email, phone
- Show upozilla, thana, union location details
- Clean table layout with hover effects

## Project Structure

```
district-management-portal/
├── app/
│   ├── login/                    # Admin login page
│   ├── token-login/              # Token-based login
│   ├── view/                     # Token user view (with filters)
│   ├── landing/                  # Home page
│   ├── dashboard/                # Admin dashboard
│   │   ├── page.tsx              # Dashboard home
│   │   ├── contacts/             # Contacts management
│   │   ├── tasks/                # Tasks management
│   │   └── ...
│   ├── api/                      # API endpoints
│   ├── providers.tsx             # Auth/Theme providers
│   └── layout.tsx                # Root layout
│
├── components/
│   ├── sidebar.tsx               # Navigation sidebar
│   └── ui/                       # shadcn/ui components
│
├── lib/
│   ├── auth.ts                   # NextAuth configuration
│   └── utils.ts                  # Utility functions
│
├── .env.local                    # Environment variables (created)
├── package.json                  # Dependencies
└── pnpm-lock.yaml               # Lock file
```

## Testing the Application

### 1. Admin Login Flow
```
1. Go to http://localhost:3000
2. Click "Admin Login"
3. Enter: admin@example.com / Admin@123
4. Click dashboard links in sidebar
5. Navigation should work smoothly
```

### 2. Token-Based View Flow
```
1. Go to http://localhost:3000
2. Click "Access with Token"
3. Enter token: DEMO-TOKEN-001
4. Use the search & filter section:
   - Search by name
   - Select upozilla
   - Then select thana
   - Then select union
5. View filtered contact list with all details
```

### 3. Back Button Testing
```
1. Login with admin credentials
2. Navigate to different dashboard pages
3. Back button should work without page reloads
```

## Environment Variables

The `.env.local` file contains:

```
NEXTAUTH_SECRET=demo-secret-key-change-in-production
NEXTAUTH_URL=http://localhost:3000
NODE_ENV=development
```

**For production**, change:
- `NEXTAUTH_SECRET` - Use a secure random string
- `NEXTAUTH_URL` - Your production URL

## Common Issues & Solutions

### Port 3000 Already in Use
```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Then restart
pnpm dev
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
pnpm install --force
```

### Session/Token Issues
```bash
# Clear browser localStorage/sessionStorage
# Or use private/incognito window
```

## Development Commands

```bash
# Start dev server (hot reload)
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linter
pnpm lint
```

## Next Steps for Deployment

When ready to deploy to Vercel:

### Option 1: Deploy via Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts
```

### Option 2: Deploy via GitHub
```bash
1. Push to GitHub repository
2. Go to https://vercel.com
3. Connect GitHub account
4. Select this repository
5. Click "Deploy"
```

See `DEPLOY.md` for detailed deployment instructions.

## Features Overview

### For Admin Users
- Dashboard with statistics
- Contact management (CRUD)
- Task creation and tracking
- Follow-up scheduling
- Notification center
- Settings page
- Generate access tokens for sharing

### For View-Only Users (Token)
- Search contacts by name
- Filter by administrative hierarchy:
  - Upozilla (District subdivisions)
  - Thana (Sub-districts)
  - Union (Smallest administrative unit)
- View contact details (name, phone, email, location)
- 1-hour session timeout
- Read-only access (no modifications)

## Architecture

- **Frontend**: Next.js 15 with React 19
- **Styling**: Tailwind CSS + shadcn/ui components
- **Authentication**: NextAuth.js with demo credentials
- **Data**: In-memory demo data (no database required for demo)
- **TypeScript**: Full type safety

## Performance

- Server-side rendering for SEO
- Client-side filtering for instant search results
- Responsive design for all screen sizes
- Mobile-optimized sidebar navigation

## Security Notes

⚠️ **This demo uses:**
- Hardcoded demo credentials (for testing only)
- In-memory data (will be lost on restart)
- Session-based tokens (1 hour expiry)

**For production, implement:**
- Real authentication with password hashing
- Database (MongoDB, PostgreSQL, etc.)
- HTTPS/TLS encryption
- CSRF protection (already via NextAuth)
- Rate limiting
- Input validation & sanitization

## Support

For issues or questions:
1. Check this file first
2. Review the dashboard pages code
3. Check browser console for errors
4. Check `pnpm dev` terminal output

## Success Checklist

After setup, verify:
- ✅ Landing page loads at http://localhost:3000
- ✅ Admin login works with demo credentials
- ✅ Dashboard displays after login
- ✅ Sidebar navigation links work
- ✅ Token login with DEMO-TOKEN-001 works
- ✅ View page shows contact list
- ✅ Filters work (name, upozilla, thana, union)
- ✅ Back button works without reload

All set! You're ready to develop locally.
