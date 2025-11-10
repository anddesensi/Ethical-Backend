# 🔐 Admin Access Credentials

## Admin Dashboard

**URL:** http://localhost:3000/admin  
**Password:** `Password`

---

## Quick Access

1. Start the server:
   ```bash
   npm run dev
   ```

2. Visit: http://localhost:3000/admin

3. Enter password: `Password`

4. View all submissions!

---

## Features

- ✅ View all user submissions
- ✅ See names, emails, dates, scores
- ✅ Export all data to CSV
- ✅ Refresh data
- ✅ Logout when done

---

## Change Password

Edit `/app/api/auth/route.ts`:

```typescript
const ADMIN_PASSWORD = "YourNewPassword";
```

---

## Production Deployment

For production, use environment variables:

1. Add to Vercel/Netlify environment variables:
   ```
   ADMIN_PASSWORD=YourSecurePassword
   ```

2. Update `/app/api/auth/route.ts`:
   ```typescript
   const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Password";
   ```

---

**⚠️ Security Note:** Change the default password before deploying to production!
