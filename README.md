# Ethics Matrix Dashboard

An interactive ethics assessment tool featuring 24 carefully crafted questions that map your ethical orientation across two dimensions:

- **X-axis**: Universalism ← → Utilitarianism
- **Y-axis**: Harmful ← → Non-harmful

## ✨ Features

### User Features
- ✅ **24 Comprehensive Questions** - Carefully designed ethical statements
- 📊 **Live Matrix Visualization** - Real-time scatter chart updates
- 💾 **Local Storage** - Answers persist across sessions
- 📥 **Export Options** - Download results as JSON or CSV
- 📝 **Submit Assessment** - Send completed results to database
- 🎨 **Modern UI** - Clean white theme with smooth interactions
- 📱 **Fully Responsive** - Works on all devices

### Admin Features
- 🔐 **Password-Protected Dashboard** - Secure admin access
- 👥 **View All Submissions** - See user names, scores, and interpretations
- 📊 **Export to CSV** - Download all submission data
- 🔄 **Real-time Updates** - Refresh to see new submissions
- 🚪 **Secure Logout** - Session management

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Setup database
npm run db:push

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Admin Access

Visit [http://localhost:3000/admin](http://localhost:3000/admin)

**Default Password:** `Password`

⚠️ **Change this before deploying to production!**

### Build for Production

```bash
npm run build
npm start
```

## How It Works

1. **Answer Questions**: Rate each of the 24 statements on a 5-point Likert scale
2. **Live Scoring**: Your position updates in real-time on the ethics matrix
3. **Interpretation**: Get insights into your ethical framework
4. **Export**: Download your results for further analysis

## Technology Stack

- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Prisma ORM + SQLite (dev) / PostgreSQL (prod)
- **Charts**: Recharts
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React

## 🗄️ Database

The app uses Prisma ORM with SQLite for development. Each submission stores:
- User name and email (optional)
- All 24 question responses
- Calculated scores (X and Y axes)
- Ethical framework interpretation
- Timestamp

### Database Commands

```bash
# Create/update database
npm run db:push

# View database in browser
npm run db:studio

# Generate Prisma client
npx prisma generate
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import repository in [Vercel](https://vercel.com)
3. Add environment variable:
   ```
   ADMIN_PASSWORD=YourSecurePassword
   ```
4. Deploy!

For detailed deployment instructions, see [GITHUB_DEPLOY.md](./GITHUB_DEPLOY.md)

### Environment Variables

```bash
# Required for production
ADMIN_PASSWORD=YourSecurePassword

# Optional: PostgreSQL (recommended for production)
DATABASE_URL=postgresql://user:password@host:5432/database
```

## 📚 Documentation

- **[BACKEND_SETUP.md](./BACKEND_SETUP.md)** - Complete backend setup guide
- **[GITHUB_DEPLOY.md](./GITHUB_DEPLOY.md)** - GitHub & deployment instructions
- **[ADMIN_CREDENTIALS.md](./ADMIN_CREDENTIALS.md)** - Admin access info
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System architecture overview

## 🔒 Security

- Password-protected admin dashboard
- Input validation on all submissions
- Environment variables for sensitive data
- SQL injection protection via Prisma ORM
- HTTPS enforced in production (Vercel)

## 📊 API Endpoints

- `POST /api/submit` - Submit assessment
- `GET /api/submissions` - Get all submissions (admin)
- `POST /api/auth` - Admin authentication

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT

## 👤 Author

Andrea De Sensi

---

**Live Demo:** [Add your deployed URL here]
