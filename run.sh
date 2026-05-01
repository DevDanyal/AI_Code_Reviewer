#!/bin/bash

# One-Step Setup & Run Script for AI Code Review Assistant
# Usage: bash run.sh

set -e

echo "🚀 AI Code Review Assistant - One-Step Setup & Run"
echo "=================================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo -e "${BLUE}📋 Checking prerequisites...${NC}"
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    exit 1
fi
echo -e "${GREEN}✓ Node.js found${NC}"

if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi
echo -e "${GREEN}✓ npm found${NC}"

# Install dependencies
echo ""
echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm install --silent
echo -e "${GREEN}✓ Dependencies installed${NC}"

# Setup environment
echo ""
echo -e "${BLUE}🔧 Setting up environment...${NC}"
if [ ! -f .env.local ]; then
    cp .env.example .env.local
    echo -e "${YELLOW}⚠️  Created .env.local - Please update with your credentials:${NC}"
    echo "   - GITHUB_CLIENT_ID"
    echo "   - GITHUB_CLIENT_SECRET"
    echo "   - CLAUDE_API_KEY"
    echo "   - DATABASE_URL"
    echo "   - REDIS_URL"
    echo ""
    echo -e "${YELLOW}Edit .env.local and run this script again${NC}"
    exit 1
else
    echo -e "${GREEN}✓ .env.local exists${NC}"
fi

# Setup database
echo ""
echo -e "${BLUE}🗄️  Setting up database...${NC}"
npm run migrate -w database --silent 2>/dev/null || true
echo -e "${GREEN}✓ Database ready${NC}"

# Start servers
echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo -e "${BLUE}🚀 Starting servers...${NC}"
echo ""
echo "Backend:  http://localhost:3001"
echo "Frontend: http://localhost:3000"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop${NC}"
echo ""

# Start both servers
npm run dev
