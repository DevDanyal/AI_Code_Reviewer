@echo off
REM Demo Mode - No Database Required
REM This shows the UI without needing PostgreSQL or Redis

echo.
echo ============================================
echo AI Code Review Assistant - DEMO MODE
echo ============================================
echo.
echo Starting demo (no database needed)...
echo.
echo Frontend: http://localhost:3000
echo.
echo Press Ctrl+C to stop
echo.

REM Start only frontend
call npm run dev:frontend
