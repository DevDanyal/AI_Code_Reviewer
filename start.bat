@echo off
REM Simple setup - just run: npm run dev

echo.
echo 🚀 Starting AI Code Review Assistant...
echo.
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:3000
echo.
echo Press Ctrl+C to stop
echo.

start "Backend" cmd /k "npm run dev:backend"
timeout /t 3 /nobreak
start "Frontend" cmd /k "npm run dev:frontend"
