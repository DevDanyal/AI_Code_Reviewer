# 🚀 COMPLETE AUTO SETUP

## Step 1: Download & Install PostgreSQL

1. Go to: https://www.postgresql.org/download/windows/
2. Click "Download the installer"
3. Run the installer
4. **Important:** Set password to: `password`
5. Keep port as `5432`
6. Click Next until done

---

## Step 2: Download & Install Redis

1. Go to: https://github.com/microsoftarchive/redis/releases
2. Download: `Redis-x64-3.0.504.msi`
3. Run the installer
4. Click Next until done

---

## Step 3: Run Auto Setup

Once both are installed, run:

```powershell
.\auto-setup.bat
```

This will:
- ✅ Start PostgreSQL
- ✅ Start Redis
- ✅ Create database
- ✅ Setup Prisma
- ✅ Run migrations
- ✅ Start backend & frontend
- ✅ Open browser automatically

---

## 🎯 Then You'll See

Browser opens automatically to:

```
http://localhost:3000
```

Sign in with GitHub and you're done! 🎉

---

## ⏱️ Total Time: ~10 minutes

1. Download PostgreSQL: 2 min
2. Install PostgreSQL: 3 min
3. Download Redis: 1 min
4. Install Redis: 2 min
5. Run auto-setup: 2 min

---

## ❓ Questions?

If anything fails, let me know the error message!
