# ⚡ ONE-STEP RUN GUIDE

## 🚀 Run Everything in One Command

### On macOS/Linux:
```bash
bash run.sh
```

### On Windows:
```bash
run.bat
```

---

## 📋 What Happens Automatically

The script will:

1. ✅ Check Node.js & npm installed
2. ✅ Install all dependencies
3. ✅ Create `.env.local` (if needed)
4. ✅ Setup database
5. ✅ Start backend (port 3001)
6. ✅ Start frontend (port 3000)

---

## 🔑 First Time Setup

### Step 1: Configure Credentials
```bash
# Edit .env.local with:
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
CLAUDE_API_KEY=your_claude_api_key
DATABASE_URL=postgresql://user:password@localhost:5432/code_review
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_jwt_secret_key
```

### Step 2: Run the Script
```bash
# macOS/Linux
bash run.sh

# Windows
run.bat
```

### Step 3: Open Browser
```
Frontend: http://localhost:3000
Backend:  http://localhost:3001
```

---

## 🎯 Quick Reference

| Command | What It Does |
|---------|-------------|
| `bash run.sh` | Setup & run everything (macOS/Linux) |
| `run.bat` | Setup & run everything (Windows) |
| `npm run dev` | Start all dev servers |
| `npm run dev:backend` | Start backend only |
| `npm run dev:frontend` | Start frontend only |
| `npm test` | Run tests |
| `npm run build` | Build for production |

---

## ⚠️ Prerequisites

Before running, make sure you have:

- ✅ Node.js 20+ installed
- ✅ PostgreSQL running
- ✅ Redis running
- ✅ GitHub OAuth app created
- ✅ Claude API key obtained

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill process on port 3001
lsof -i :3001 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### Database Connection Error
```bash
# Check PostgreSQL is running
psql -U postgres -d code_review

# Check connection string in .env.local
DATABASE_URL=postgresql://user:password@localhost:5432/code_review
```

### Redis Connection Error
```bash
# Check Redis is running
redis-cli ping
# Should return: PONG
```

---

## 📊 What You'll See

```
🚀 AI Code Review Assistant - One-Step Setup & Run
==================================================

📋 Checking prerequisites...
✓ Node.js found
✓ npm found

📦 Installing dependencies...
✓ Dependencies installed

🔧 Setting up environment...
✓ .env.local exists

🗄️  Setting up database...
✓ Database ready

✅ Setup complete!

🚀 Starting servers...

Backend:  http://localhost:3001
Frontend: http://localhost:3000

Press Ctrl+C to stop
```

---

## ✨ That's It!

One command and everything is running. No manual steps needed.

**macOS/Linux:** `bash run.sh`
**Windows:** `run.bat`

---

## 🎉 Next Steps

1. Open http://localhost:3000
2. Sign in with GitHub
3. Create a team
4. Add a repository
5. Create a test PR
6. Watch the AI analysis run

---

**Built with ❤️ using Claude AI**
