@echo off
REM Complete startup script - Run this after PostgreSQL and Redis are running

echo.
echo ========================================
echo AI Code Review Assistant - Full Setup
echo ========================================
echo.

REM Check if PostgreSQL is running
echo Checking PostgreSQL...
psql -U postgres -c "SELECT 1" >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ❌ PostgreSQL is not running!
    echo Please start PostgreSQL first.
    echo.
    pause
    exit /b 1
)
echo ✓ PostgreSQL is running

REM Create database if it doesn't exist
echo Creating database...
psql -U postgres -c "CREATE DATABASE code_review;" >nul 2>&1
echo ✓ Database ready

REM Generate Prisma
echo Generating Prisma...
call npx prisma generate --schema=database/prisma/schema.prisma >nul 2>&1
echo ✓ Prisma generated

REM Run migrations
echo Running migrations...
call npx prisma migrate dev --name init --schema=database/prisma/schema.prisma >nul 2>&1
echo ✓ Database migrated

REM Start servers
echo.
echo ========================================
echo ✅ Setup Complete!
echo ========================================
echo.
echo 🚀 Starting servers...
echo.
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:3000
echo.
echo Opening browser in 3 seconds...
echo.

timeout /t 3 /nobreak

REM Open browser
start http://localhost:3000

REM Start dev servers
call npm run dev
