#!/bin/bash
# Simple setup - just run: npm run dev

echo "🚀 Starting AI Code Review Assistant..."
echo ""
echo "Backend:  http://localhost:3001"
echo "Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop"
echo ""

npm run dev:backend &
BACKEND_PID=$!

sleep 3

npm run dev:frontend &
FRONTEND_PID=$!

wait
