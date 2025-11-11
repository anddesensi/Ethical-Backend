# 🔧 Backend Platform Files Only

This folder contains **only the backend files** for the Ethics Matrix Dashboard.

---

## 📁 Folder Structure

```
BACKEND_ONLY/
├── app/
│   ├── api/
│   │   ├── submit/
│   │   │   └── route.ts          # POST endpoint - Submit assessment
│   │   ├── submissions/
│   │   │   └── route.ts          # GET endpoint - List all submissions
│   │   └── auth/
│   │       └── route.ts          # POST endpoint - Admin authentication
│   ├── admin/
│   │   └── page.tsx              # Admin dashboard UI
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── lib/
│   └── prisma.ts                 # Prisma client singleton
├── prisma/
│   └── schema.prisma             # Database schema
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── next.config.js                # Next.js config
├── .env.example                  # Environment variables template
└── .gitignore                    # Git ignore rules
```

---

## 🎯 Backend Components

### 1. **API Endpoints**

#### **POST /api/submit**
Submit a new assessment result.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "answers": {
    "1": 2,
    "2": -1,
    ...
  },
  "scores": {
    "x": 0.456,
    "y": -0.234
  },
  "interpretation": {
    "framework": "Utilitarian orientation",
    "harmOrientation": "Risk-accepting approach"
  }
}
```

**Response:**
```json
{
  "success": true,
  "submissionId": "clxyz123...",
  "message": "Assessment submitted successfully!"
}
```

#### **GET /api/submissions**
Retrieve all submissions (most recent first).

**Query Parameters:**
- `limit` (optional, default: 100)
- `offset` (optional, default: 0)

**Response:**
```json
{
  "submissions": [
    {
      "id": "clxyz123...",
      "name": "John Doe",
      "email": null,
      "scoreX": 0.456,
      "scoreY": -0.234,
      "framework": "Utilitarian orientation",
      "harmOrientation": "Risk-accepting approach",
      "answers": {...},
      "createdAt": "2025-11-10T19:30:00.000Z"
    }
  ],
  "total": 1,
  "limit": 100,
  "offset": 0
}
```

#### **POST /api/auth**
Authenticate admin user.

**Request Body:**
```json
{
  "password": "YourPassword"
}
```

**Response:**
```json
{
  "success": true
}
```

### 2. **Database Schema**

**Submission Model:**
```prisma
model Submission {
  id               String   @id @default(cuid())
  name             String
  email            String?
  scoreX           Float
  scoreY           Float
  framework        String
  harmOrientation  String
  answers          String   // JSON string
  createdAt        DateTime @default(now())
}
```

### 3. **Admin Dashboard**

Password-protected admin interface at `/admin`:
- View all submissions
- Sort by date (most recent first)
- Export to CSV
- See scores and interpretations
- Logout functionality

---

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd BACKEND_ONLY
npm install
```

### 2. Configure Environment

Create `.env` file:
```bash
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL="file:./dev.db"
ADMIN_PASSWORD="YourSecurePassword"
```

### 3. Initialize Database

```bash
npx prisma generate
npx prisma db push
```

### 4. Start Development Server

```bash
npm run dev
```

Server runs at: **http://localhost:3000**

---

## 📋 Required Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@prisma/client": "^5.0.0"
  },
  "devDependencies": {
    "prisma": "^5.0.0",
    "typescript": "^5.0.0",
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0"
  }
}
```

---

## 🔐 Security

### Admin Password
- Set via `ADMIN_PASSWORD` environment variable
- Default in code: "Password" (change this!)
- Used for `/admin` access

### Database
- SQLite for development (`dev.db`)
- PostgreSQL recommended for production
- Update `DATABASE_URL` in `.env`

---

## 🌐 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
2. **Import to Vercel**
3. **Add Environment Variables:**
   - `ADMIN_PASSWORD` = Your secure password
   - `DATABASE_URL` = Your database connection string

4. **Deploy!**

### Database Options

**Development:**
```env
DATABASE_URL="file:./dev.db"
```

**Production (PostgreSQL):**
```env
DATABASE_URL="postgresql://user:password@host:5432/database"
```

---

## 🧪 Testing Endpoints

### Test Submit
```bash
curl -X POST http://localhost:3000/api/submit \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Smith",
    "answers": {"1": 2, "2": -1},
    "scores": {"x": 0.5, "y": -0.3},
    "interpretation": {
      "framework": "Utilitarian",
      "harmOrientation": "Risk-accepting"
    }
  }'
```

### Test List
```bash
curl http://localhost:3000/api/submissions
```

### Test Auth
```bash
curl -X POST http://localhost:3000/api/auth \
  -H "Content-Type: application/json" \
  -d '{"password": "Password"}'
```

---

## 📊 Database Commands

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Open Prisma Studio (database GUI)
npx prisma studio

# Reset database
npx prisma db push --force-reset
```

---

## 🔧 File Descriptions

| File | Purpose |
|------|---------|
| `app/api/submit/route.ts` | Handle assessment submissions |
| `app/api/submissions/route.ts` | Retrieve all submissions |
| `app/api/auth/route.ts` | Admin authentication |
| `app/admin/page.tsx` | Admin dashboard UI |
| `lib/prisma.ts` | Database client |
| `prisma/schema.prisma` | Database structure |
| `package.json` | Project dependencies |
| `.env.example` | Environment template |

---

## ✅ What's Included

✅ **3 API Endpoints** (submit, list, auth)
✅ **Admin Dashboard** (password-protected)
✅ **Database Schema** (Prisma + SQLite)
✅ **Authentication** (password-based)
✅ **TypeScript Support**
✅ **Next.js 14** (App Router)
✅ **Production Ready**

---

## ❌ What's NOT Included

❌ Frontend assessment UI (index.html)
❌ UI components (buttons, cards, etc.)
❌ Static preview files
❌ Documentation files
❌ Helper scripts

---

## 🎯 Use Cases

This backend can be used with:
- The standalone `index.html` file
- A React/Next.js frontend
- A mobile app
- Any client that can make HTTP requests

---

## 📞 API Summary

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/submit` | POST | Submit assessment |
| `/api/submissions` | GET | List all submissions |
| `/api/auth` | POST | Admin login |
| `/admin` | GET | Admin dashboard |

---

**This is a complete, standalone backend ready to deploy!** 🚀
