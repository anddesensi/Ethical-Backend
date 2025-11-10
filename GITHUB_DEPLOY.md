# 🚀 GitHub Integration & Deployment Guide

## Quick GitHub Upload

Your repository is ready to push to GitHub!

### Step 1: Check Git Status

```bash
cd /Users/andreadesensi/Downloads/DASHBOARD
git status
```

### Step 2: Create GitHub Repository

1. Go to: https://github.com/new
2. **Repository name:** `ethics-matrix-dashboard`
3. **Description:** `Interactive ethics assessment tool with 24 questions, live matrix visualization, and admin dashboard`
4. **Visibility:** Public (or Private)
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **"Create repository"**

### Step 3: Push to GitHub

After creating the repository, run:

```bash
cd /Users/andreadesensi/Downloads/DASHBOARD

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/ethics-matrix-dashboard.git

# Push code
git branch -M main
git push -u origin main
```

**Or use SSH:**
```bash
git remote add origin git@github.com:YOUR_USERNAME/ethics-matrix-dashboard.git
git branch -M main
git push -u origin main
```

---

## 🌐 Deploy to Vercel (Recommended)

### Option 1: Deploy from GitHub (Easiest)

1. Go to: https://vercel.com/new
2. **Import** your GitHub repository
3. **Framework Preset:** Next.js (auto-detected)
4. **Environment Variables:**
   ```
   ADMIN_PASSWORD=YourSecurePassword
   DATABASE_URL=postgresql://...  (if using PostgreSQL)
   ```
5. Click **Deploy**
6. Done! Your site is live! 🎉

### Option 2: Deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

---

## 🗄️ Database Setup for Production

### Option A: Vercel Postgres (Recommended)

1. In Vercel Dashboard → **Storage** → **Create Database**
2. Select **Postgres**
3. Copy the `DATABASE_URL`
4. Add to **Environment Variables**
5. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
6. Deploy again

### Option B: Supabase (Free PostgreSQL)

1. Go to: https://supabase.com
2. Create new project
3. Get connection string from **Settings** → **Database**
4. Add as `DATABASE_URL` environment variable

### Option C: Keep SQLite (Simple)

SQLite works for moderate traffic. No changes needed!

---

## 🔐 Environment Variables for Production

Add these in Vercel/Netlify dashboard:

```bash
# Required
ADMIN_PASSWORD=YourSecurePassword123

# Optional (if using PostgreSQL)
DATABASE_URL=postgresql://user:password@host:5432/database
```

**⚠️ Never commit `.env` files to GitHub!**

---

## 📋 Pre-Deployment Checklist

- ✅ `.gitignore` configured (database files excluded)
- ✅ Environment variables documented
- ✅ README.md with project description
- ✅ Admin password changed from default
- ✅ Database schema ready
- ✅ All dependencies in package.json

---

## 🔄 Continuous Deployment

Once connected to Vercel/Netlify:

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Update feature"
   git push
   ```

2. **Auto-deploy:** Vercel/Netlify automatically deploys!

3. **View logs:** Check deployment status in dashboard

---

## 📊 Post-Deployment Setup

### 1. Initialize Database

After first deployment, run:

```bash
# If using Vercel
vercel env pull .env.local
npx prisma db push
```

### 2. Test Admin Access

Visit: `https://your-app.vercel.app/admin`  
Password: Your `ADMIN_PASSWORD`

### 3. Test User Flow

1. Visit: `https://your-app.vercel.app`
2. Answer questions
3. Submit assessment
4. Check admin dashboard

---

## 🛠️ Troubleshooting

### Build Fails

**Error:** `Cannot find module '@prisma/client'`

**Fix:**
```bash
# Ensure postinstall script in package.json
"scripts": {
  "postinstall": "prisma generate"
}
```

### Database Connection Error

**Error:** `Can't reach database server`

**Fix:**
- Check `DATABASE_URL` is set correctly
- Ensure database is accessible from Vercel
- Verify connection string format

### Admin Login Not Working

**Error:** `Invalid password`

**Fix:**
- Check `ADMIN_PASSWORD` environment variable is set
- Redeploy after adding environment variables
- Clear browser cache

---

## 📁 What Gets Deployed

```
✅ Included in Git:
- All source code
- Configuration files
- README and documentation
- Prisma schema

❌ Excluded from Git (.gitignore):
- node_modules/
- .next/ (build output)
- .env files
- Database files (*.db)
- IDE settings
```

---

## 🎯 Deployment URLs

After deployment, you'll have:

- **Main App:** `https://your-app.vercel.app`
- **Admin:** `https://your-app.vercel.app/admin`
- **API Endpoints:**
  - `https://your-app.vercel.app/api/submit`
  - `https://your-app.vercel.app/api/submissions`
  - `https://your-app.vercel.app/api/auth`

---

## 🔒 Security Best Practices

1. ✅ Change default admin password
2. ✅ Use environment variables
3. ✅ Enable HTTPS only (automatic on Vercel)
4. ✅ Add rate limiting (future enhancement)
5. ✅ Regular backups of database
6. ✅ Monitor submission logs

---

## 📈 Monitoring & Analytics

### View Submissions

Admin dashboard shows:
- Total submissions
- Recent activity
- Export to CSV

### Vercel Analytics (Optional)

Add to your project:
```bash
npm install @vercel/analytics
```

---

## 🎉 You're Ready!

Your Ethics Matrix Dashboard is ready for GitHub and production deployment!

**Next Steps:**
1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy!
5. Share your live URL!

---

**Need help?** Check the documentation or deployment logs.
