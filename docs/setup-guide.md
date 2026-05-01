# Setup Guide

## Prerequisites

- Node.js 20+
- PostgreSQL 15+
- Redis
- GitHub/GitLab account
- Claude API key

## Local Development Setup

### 1. Clone & Install

```bash
git clone <repo-url>
cd home_portfolio
npm install
```

### 2. Environment Variables

Create `.env.local`:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/code_review

# Redis
REDIS_URL=redis://localhost:6379

# GitHub OAuth
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GITHUB_CALLBACK_URL=http://localhost:3000/auth/callback

# Claude API
CLAUDE_API_KEY=your_claude_api_key

# JWT
JWT_SECRET=your_jwt_secret_key

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 3. Database Setup

```bash
# Create database
createdb code_review

# Run migrations
npm run migrate

# Seed test data (optional)
npm run seed
```

### 4. Start Services

```bash
# Terminal 1: Backend
npm run dev:backend

# Terminal 2: Frontend
npm run dev:frontend

# Terminal 3: Redis (if not running as service)
redis-server
```

### 5. Access Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- API Docs: http://localhost:3001/api/docs

## GitHub OAuth Setup

1. Go to GitHub Settings → Developer settings → OAuth Apps
2. Create new OAuth App
3. Set Authorization callback URL: `http://localhost:3000/auth/callback`
4. Copy Client ID and Secret to `.env.local`

## Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

## Debugging

```bash
# Enable debug logs
DEBUG=* npm run dev:backend

# VS Code debugger
# Add breakpoints and press F5
```

## Common Issues

**Port already in use:**
```bash
lsof -i :3000  # Find process
kill -9 <PID>  # Kill it
```

**Database connection error:**
```bash
# Check PostgreSQL is running
psql -U postgres -d code_review
```

**Redis connection error:**
```bash
# Check Redis is running
redis-cli ping  # Should return PONG
```
