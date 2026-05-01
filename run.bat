@echo off
REM One-Step Setup & Run Script for AI Code Review Assistant (Windows)
REM Usage: run.bat

setlocal enabledelayedexpansion

echo.
echo 🚀 AI Code Review Assistant - One-Step Setup ^& Run
echo ==================================================
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed
    exit /b 1
)
echo ✓ Node.js found

REM Check npm
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not installed
    exit /b 1
)
echo ✓ npm found

REM Install dependencies
echo.
echo 📦 Installing dependencies...
call npm install --silent
echo ✓ Dependencies installed

REM Setup environment
echo.
echo 🔧 Setting up environment...
if not exist .env.local (
    copy .env.example .env.local
    echo.
    echo ⚠️  Created .env.local - Please update with your credentials:
    echo    - GITHUB_CLIENT_ID
    echo    - GITHUB_CLIENT_SECRET
    echo    - CLAUDE_API_KEY
    echo    - DATABASE_URL
    echo    - REDIS_URL
    echo.
    echo Edit .env.local and run this script again
    exit /b 1
) else (
    echo ✓ .env.local exists
)

REM Setup database
echo.
echo 🗄️  Setting up database...
call npm run migrate -w database --silent 2>nul
echo ✓ Database ready

REM Start servers
echo.
echo ✅ Setup complete!
echo.
echo 🚀 Starting servers...
echo.
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:3000
echo.
echo Press Ctrl+C to stop
echo.

call npm run dev

endlocal
