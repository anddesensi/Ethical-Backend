# Backend Setup Guide - Ethics Matrix Dashboard

## 🎯 Overview

Your Ethics Matrix Dashboard now has a complete backend architecture that:
- ✅ Collects user names and email (optional)
- ✅ Stores all assessment responses in a database
- ✅ Provides an admin dashboard to view all submissions
- ✅ Exports data to CSV

## 📦 What Was Added

### Database Layer
- **Prisma ORM** with SQLite (easy to upgrade to PostgreSQL)
- **Schema**: Stores name, email, scores, interpretation, and all answers
- **Location**: `/prisma/schema.prisma`

### API Endpoints
1. **POST `/api/submit`** - Submit assessment results
2. **GET `/api/submissions`** - Fetch all submissions (admin)

### Frontend Components
1. **SubmissionDialog** - Modal for collecting user info
2. **Admin Dashboard** - View all submissions at `/admin`
3. **Submit Button** - Appears when all 24 questions are answered

## 🚀 Setup Instructions

### Step 1: Install Dependencies

```bash
cd /Users/andreadesensi/Downloads/DASHBOARD
npm install
```

This will install:
- `@prisma/client` - Database client
- `prisma` - Database toolkit
- All existing dependencies

### Step 2: Initialize Database

```bash
# Create the database and tables
npm run db:push
```

This creates a `dev.db` SQLite file in the `/prisma` folder.

### Step 3: Run the Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

### Step 4: Test the Flow

1. **Answer all 24 questions**
2. **Click "Submit Assessment"** button (appears when complete)
3. **Enter your name** (required) and email (optional)
4. **Submit** - Data is saved to database

### Step 5: View Submissions (Admin)

Visit: http://localhost:3000/admin

**Password:** `Password`

After logging in, you'll see:
- All submissions with names, dates, scores
- Ethical framework and harm orientation
- Export to CSV button
- Logout button

## 📊 Database Schema

```prisma
model Submission {
  id              String   @id @default(cuid())
  name            String
  email           String?
  createdAt       DateTime @default(now())
  scoreX          Float
  scoreY          Float
  framework       String
  harmOrientation String
  answers         String   // JSON of all 24 answers
}
```

## 🔧 Database Management

### View Database in Browser
```bash
npm run db:studio
```
Opens Prisma Studio at http://localhost:5555

### Reset Database
```bash
rm prisma/dev.db
npm run db:push
```

## 🌐 Production Deployment

### Option 1: Vercel + PostgreSQL (Recommended)

1. **Add PostgreSQL database** (Vercel Postgres or Supabase)

2. **Update `prisma/schema.prisma`**:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

3. **Add environment variable** in Vercel:
```
DATABASE_URL=postgresql://...
```

4. **Deploy**:
```bash
vercel --prod
```

### Option 2: Keep SQLite (Simple)

SQLite works fine for moderate traffic. Just deploy as-is!

## 📁 File Structure

```
/app
  /api
    /submit/route.ts          # Submit endpoint
    /submissions/route.ts     # Admin endpoint
  /admin/page.tsx             # Admin dashboard
  page.tsx                    # Main dashboard (updated)
/components
  SubmissionDialog.tsx        # Submission form modal
/prisma
  schema.prisma               # Database schema
  dev.db                      # SQLite database (created after db:push)
/lib
  prisma.ts                   # Prisma client singleton
```

## 🔐 Security Notes

### Current Setup
- ✅ **Password-protected admin dashboard**
  - Password: `Password`
  - Location: `/app/api/auth/route.ts`
- ✅ **Basic input validation** on submissions
- ⚠️ **SQLite database** in project folder (fine for development)
- ⚠️ **No rate limiting** (anyone can submit multiple times)

### Change Admin Password

Edit `/app/api/auth/route.ts`:
```typescript
const ADMIN_PASSWORD = "YourNewPassword";
```

### For Production
Consider adding:
1. ✅ **Admin authentication** - Already implemented!
2. **Environment variables** for password (don't hardcode)
3. **Rate limiting** on submit endpoint
4. **CAPTCHA** to prevent spam submissions
5. **HTTPS only** in production
6. **Session management** (currently password required each visit)

### Use Environment Variables (Recommended)

1. Create `.env.local`:
```
ADMIN_PASSWORD=YourSecurePassword
```

2. Update `/app/api/auth/route.ts`:
```typescript
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Password";
```

3. Add to `.gitignore`:
```
.env.local
```

## 📊 Data Export

### From Admin Dashboard
- Click "Export CSV" button
- Downloads all submissions with scores and interpretations

### From Database Directly
```bash
npm run db:studio
# Browse and export from Prisma Studio
```

## 🎨 Customization

### Add More Fields
Edit `/prisma/schema.prisma`:
```prisma
model Submission {
  // ... existing fields
  organization String?
  role         String?
}
```

Then:
```bash
npm run db:push
```

Update `/components/SubmissionDialog.tsx` to collect these fields.

## ❓ Troubleshooting

### "Cannot find module @prisma/client"
```bash
npm install
npx prisma generate
```

### Database not created
```bash
npm run db:push
```

### Port 3000 already in use
```bash
# Kill the process or use different port
npm run dev -- -p 3001
```

## 🎯 Next Steps

1. ✅ Test locally
2. ✅ Add more fields if needed
3. ✅ Deploy to Vercel/Netlify
4. ✅ Add authentication for admin
5. ✅ Upgrade to PostgreSQL for production

---

**Your backend is ready!** Run `npm install` and `npm run db:push` to get started.
