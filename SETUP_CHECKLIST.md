# ✅ FINAL SETUP CHECKLIST

## Before You Run Anything

### 1. Do You Have PostgreSQL?
```powershell
psql --version
```
If not installed, download from: https://www.postgresql.org/download/

### 2. Do You Have Redis?
```powershell
redis-cli --version
```
If not installed, download from: https://redis.io/download

---

## Setup Steps (Copy & Paste)

### Step 1: Start PostgreSQL
- Windows: Open pgAdmin or Services and start PostgreSQL
- macOS: `brew services start postgresql`
- Linux: `sudo systemctl start postgresql`

### Step 2: Start Redis
- Windows: Start Redis server
- macOS: `brew services start redis`
- Linux: `sudo systemctl start redis-server`

### Step 3: Create Database
```powershell
psql -U postgres -c "CREATE DATABASE code_review;"
```

### Step 4: Setup Environment
Edit `.env.local` and make sure you have:
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/code_review
REDIS_URL=redis://localhost:6379
GITHUB_CLIENT_ID=your_github_id
GITHUB_CLIENT_SECRET=your_github_secret
CLAUDE_API_KEY=your_claude_key
JWT_SECRET=your_secret_key
```

### Step 5: Run Migrations
```powershell
npx prisma migrate dev --name init --schema=database/prisma/schema.prisma
```

### Step 6: Start the App
```powershell
npm run dev
```

---

## 🎯 Then Open This Link

Once you see "Backend: http://localhost:3001" and "Frontend: http://localhost:3000" in the terminal:

**Open in your browser:**
```
http://localhost:3000
```

---

## ❓ Do You Have PostgreSQL & Redis?

**Answer YES or NO and I'll help you install them!**
