# District Management Portal

A comprehensive admin management system for managing personnel data and work tasks across hierarchical district structures (District → Upazila → Union → People).

## Features

✅ **Hierarchical Access Control**
- District, Upazila, and Union level administrators
- Each admin sees only their level and below
- Role-based authentication with email/password

✅ **Contact Management**
- Add/edit/delete contacts (people) in each union
- Store photo, phone, email, and address
- Search and filter contacts

✅ **Task Management**
- Create and assign tasks to contacts
- Set due dates and follow-up dates
- Track task status (pending/done)
- Add follow-up notes with dates

✅ **Follow-up Tracking**
- Calendar view of follow-up dates
- Filter by today, overdue, and upcoming
- Track follow-up history for each task

✅ **Notifications**
- In-app notification system
- Automatic alerts for follow-up dates
- Mark notifications as read

✅ **View-Only Access**
- Generate 1-hour access tokens for read-only users
- Token-based authentication
- Automatic expiration after 1 hour

✅ **Security**
- NextAuth.js for authentication
- Password reset via email
- Session management with 1-hour timeout
- Secure password hashing with bcrypt

## Tech Stack

- **Frontend:** Next.js 15, React, TypeScript, Tailwind CSS, shadcn/ui
- **Backend:** Next.js API Routes, TypeScript
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** NextAuth.js v4
- **Storage:** Vercel Blob (for photo uploads)
- **UI Components:** shadcn/ui, Lucide Icons

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm, pnpm, or yarn

### Installation

1. **Clone and Install Dependencies**
```bash
git clone <repository-url>
cd district-management-portal
pnpm install
```

2. **Configure Environment Variables**

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

**Key Configuration:**
- `MONGODB_URI`: Your MongoDB connection string
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
- `NEXTAUTH_URL`: http://localhost:3000 (for development)
- `BLOB_READ_WRITE_TOKEN`: (Optional) Vercel Blob token for photo uploads

3. **Seed Demo Data** (Optional)

If you have MongoDB running locally:

```bash
node scripts/seed.js
```

This creates:
- District Admin (admin@example.com / Admin@123)
- Upazila Admin (upazila1@example.com / Admin@123)
- Union Admin (union1@example.com / Admin@123)

4. **Start Development Server**

```bash
pnpm dev
```

Visit http://localhost:3000

## Usage

### Login

Default credentials (after seeding):
- **Email:** admin@example.com
- **Password:** Admin@123

### Creating Users

1. Go to Settings → View-Only Access Tokens
2. Click "Generate New Token"
3. Share the token with users (valid for 1 hour)

### Managing Contacts

1. Navigate to **Contacts**
2. Click "Add Contact"
3. Fill in details (name, phone, email, address)
4. Save

### Creating Tasks

1. Go to **Tasks**
2. Click "Create Task"
3. Select contact, set due date and follow-up date
4. Add description

### Tracking Follow-ups

1. Navigate to **Follow-ups**
2. Filter by Today, Overdue, or Upcoming
3. Click task to add follow-up notes
4. Mark as done when complete

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new admin
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

### Contacts
- `GET /api/contacts` - Get all contacts
- `POST /api/contacts` - Create contact
- `GET /api/contacts/[id]` - Get contact details
- `PATCH /api/contacts/[id]` - Update contact
- `DELETE /api/contacts/[id]` - Delete contact

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `GET /api/tasks/[id]` - Get task details
- `PATCH /api/tasks/[id]` - Update task
- `DELETE /api/tasks/[id]` - Delete task
- `GET /api/tasks/[id]/followups` - Get follow-up history
- `POST /api/tasks/[id]/followups` - Add follow-up note

### Notifications
- `GET /api/notifications` - Get user notifications
- `PATCH /api/notifications/[id]` - Mark as read
- `DELETE /api/notifications/[id]` - Delete notification

### Tokens (View-Only Access)
- `GET /api/tokens` - Get generated tokens
- `POST /api/tokens` - Generate new token
- `DELETE /api/tokens/[id]` - Revoke token
- `POST /api/tokens/validate` - Validate token

### Locations
- `GET /api/locations` - Get all locations
- `POST /api/locations` - Create location

## Database Schema

### Users
- name, email, phone, photo, address
- role: 'admin' | 'user'
- adminLevel: 'district' | 'upazila' | 'union'
- password (hashed)
- status: 'active' | 'inactive'

### Locations (District/Upazila/Union)
- name, type ('district' | 'upazila' | 'union')
- parentId (for hierarchy)
- adminId (reference to User)

### Contacts (People)
- name, phone, email, address
- photo (Vercel Blob URL)
- unionId (reference to Location)
- status: 'active' | 'inactive'

### Tasks
- title, description
- assignedTo (reference to Contact)
- createdBy (reference to User)
- dueDate, nextFollowUpDate
- status: 'pending' | 'done'
- followUpHistory (array of notes with dates)

### Notifications
- userId, taskId
- message, type ('followup' | 'reminder')
- read: boolean

### AccessTokens (View-Only)
- token (unique)
- createdBy (reference to User)
- expiresAt (1 hour from creation)
- status: 'active' | 'revoked'

## Deployment on Vercel

### 1. Connect GitHub Repository

Push your code to GitHub and connect to Vercel.

### 2. Set Environment Variables

In Vercel dashboard → Settings → Environment Variables:

```
MONGODB_URI=<your-mongodb-atlas-url>
NEXTAUTH_SECRET=<generate-with-openssl-rand-base64-32>
NEXTAUTH_URL=<your-vercel-domain>
BLOB_READ_WRITE_TOKEN=<optional-vercel-blob-token>
EMAIL_SERVER_HOST=<smtp-host>
EMAIL_SERVER_PORT=<smtp-port>
EMAIL_SERVER_USER=<email>
EMAIL_SERVER_PASSWORD=<password>
EMAIL_FROM=<from-email>
```

### 3. MongoDB Setup

- Use MongoDB Atlas (cloud)
- Create a cluster and database
- Get connection string with credentials
- Whitelist Vercel IP addresses

### 4. Deploy

Push to GitHub and Vercel will auto-deploy. Your app is live!

## Password Reset (Email Setup)

To enable password reset emails:

1. Set up SMTP credentials in `.env.local`
2. Update `/lib/api-utils.ts` to use nodemailer
3. Test with development credentials first

## Security Notes

- Always use HTTPS in production
- Rotate `NEXTAUTH_SECRET` regularly
- Use strong MongoDB passwords
- Implement rate limiting for API endpoints
- Keep dependencies updated
- Never commit `.env.local` to version control

## Performance Optimization

- Data is fetched on-demand (no automatic polling)
- Contacts are cached in component state
- Task lists load on page visit
- Follow-ups filtered on client-side
- Notifications lazy-loaded

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### MongoDB Connection Error
- Check connection string in `.env.local`
- Verify MongoDB is running
- Check firewall/network permissions

### Login Error
- Verify credentials are correct
- Check MongoDB is populated with users
- Clear browser cookies and try again

### Token Expiration
- Tokens expire after 1 hour
- Generate a new token for continued access
- Session also expires after 1 hour

### Image Upload Issues
- Verify BLOB_READ_WRITE_TOKEN is set (optional)
- Without it, images are stored as URLs
- Add token in Vercel settings for production

## Support

For issues or questions:
1. Check README documentation
2. Review API endpoints
3. Check browser console for errors
4. Verify environment variables are set correctly

## License

This project is provided as-is for demonstration and commercial use.

---

**Ready to Deploy!** Push to GitHub and deploy to Vercel with a single click. All features are production-ready and fully functional.
