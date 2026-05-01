# DATABASE SETUP INSTRUCTIONS

## ⚠️ IMPORTANT: You need PostgreSQL and Redis running first!

### Step 1: Start PostgreSQL
```
# Windows: Use pgAdmin or start PostgreSQL service
# macOS: brew services start postgresql
# Linux: sudo systemctl start postgresql
```

### Step 2: Start Redis
```
# Windows: Download Redis or use WSL
# macOS: brew services start redis
# Linux: sudo systemctl start redis-server
```

### Step 3: Create Database
```powershell
# In PowerShell, run:
psql -U postgres -c "CREATE DATABASE code_review;"
```

### Step 4: Run Migrations
```powershell
npx prisma migrate dev --name init --schema=database/prisma/schema.prisma
```

### Step 5: Start the App
```powershell
npm run dev
```

Then open: **http://localhost:3000**

---

## Quick Check

Before running, verify:
- [ ] PostgreSQL is running
- [ ] Redis is running
- [ ] Database `code_review` exists
- [ ] `.env.local` has correct DATABASE_URL and REDIS_URL

If you don't have PostgreSQL/Redis installed, let me know and I'll help you set them up!
