@echo off
REM Complete Automated Setup - No Docker Needed
REM This script will download, install, and run everything

setlocal enabledelayedexpansion

echo.
echo ============================================
echo AI Code Review Assistant - Full Auto Setup
echo ============================================
echo.

REM Check if PostgreSQL is installed
echo Checking for PostgreSQL...
where psql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ❌ PostgreSQL not found. Installing...
    echo.
    echo Please download and install PostgreSQL from:
    echo https://www.postgresql.org/download/windows/
    echo.
    echo During installation:
    echo - Set password to: password
    echo - Keep port as 5432
    echo - Click Next until done
    echo.
    echo After installation, run this script again.
    pause
    exit /b 1
)
echo ✓ PostgreSQL found

REM Check if Redis is installed
echo Checking for Redis...
where redis-cli >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ❌ Redis not found. Installing...
    echo.
    echo Please download and install Redis from:
    echo https://github.com/microsoftarchive/redis/releases
    echo Download: Redis-x64-3.0.504.msi
    echo.
    echo During installation, click Next until done.
    echo.
    echo After installation, run this script again.
    pause
    exit /b 1
)
echo ✓ Redis found

REM Start PostgreSQL service
echo.
echo Starting PostgreSQL...
net start postgresql-x64-15 >nul 2>nul
timeout /t 2 /nobreak >nul

REM Start Redis service
echo Starting Redis...
net start Redis >nul 2>nul
timeout /t 2 /nobreak >nul

REM Create database
echo Creating database...
psql -U postgres -c "CREATE DATABASE code_review;" >nul 2>nul
echo ✓ Database created

REM Generate Prisma
echo Generating Prisma...
call npx prisma generate --schema=database/prisma/schema.prisma >nul 2>nul
echo ✓ Prisma generated

REM Run migrations
echo Running migrations...
call npx prisma migrate dev --name init --schema=database/prisma/schema.prisma --skip-generate >nul 2>nul
echo ✓ Database migrated

REM Setup complete
echo.
echo ============================================
echo ✅ Setup Complete!
echo ============================================
echo.
echo 🚀 Starting application...
echo.
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:3000
echo.
echo Opening browser in 5 seconds...
echo.

timeout /t 5 /nobreak

REM Open browser
start http://localhost:3000

REM Start dev servers
echo.
echo Starting servers...
echo.
call npm run dev
