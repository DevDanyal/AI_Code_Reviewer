@echo off
REM One-Step Setup & Run Script for AI Code Review Assistant (Windows)
REM Usage: run.bat

setlocal enabledelayedexpansion

echo.
echo AI Code Review Assistant - Setup ^& Run
echo ==========================================
echo.

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Node.js is not installed
    exit /b 1
)

call npm install --silent 2>nul
call npm run migrate -w database --silent 2>nul

start "Frontend" cmd /k "npm run dev:frontend"
timeout /t 2 /nobreak >nul
start "Backend" cmd /k "npm run dev:backend"
timeout /t 3 /nobreak >nul
start http://localhost:3000

endlocal