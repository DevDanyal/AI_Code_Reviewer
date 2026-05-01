#!/bin/bash

# Setup script for AI Code Review Assistant

set -e

echo "🚀 Setting up AI Code Review Assistant..."

# Check prerequisites
echo "📋 Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi

if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL client not found. Make sure PostgreSQL is running."
fi

if ! command -v redis-cli &> /dev/null; then
    echo "⚠️  Redis client not found. Make sure Redis is running."
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Setup environment
echo "🔧 Setting up environment..."
if [ ! -f .env.local ]; then
    cp .env.example .env.local
    echo "✅ Created .env.local - please update with your credentials"
else
    echo "✅ .env.local already exists"
fi

# Setup database
echo "🗄️  Setting up database..."
npm run migrate -w database

# Build projects
echo "🔨 Building projects..."
npm run build

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your credentials"
echo "2. Start development servers:"
echo "   - Backend: npm run dev:backend"
echo "   - Frontend: npm run dev:frontend"
echo "3. Open http://localhost:3000 in your browser"
echo ""
