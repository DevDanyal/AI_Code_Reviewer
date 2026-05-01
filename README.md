# AI Code Review Assistant

A modern, professional SaaS application that uses Claude AI to automatically review GitHub pull requests, catch bugs, and enforce coding standards.

## Features

- **Intelligent Code Analysis** - Security vulnerabilities, performance issues, code quality checks
- **Smart Suggestions** - Inline fixes with severity scoring and confidence levels
- **Team Collaboration** - Manage teams, assign roles, custom rules per team
- **Real-time Updates** - WebSocket notifications when reviews complete
- **GitHub Integration** - Automatic PR analysis via webhooks
- **Analytics Dashboard** - Track metrics, trends, and team performance
- **Enterprise Ready** - SSO, compliance reports, self-hosted option

## Tech Stack

**Frontend:**
- Next.js 15 with React 19
- TypeScript
- Tailwind CSS + shadcn/ui
- Monaco Editor for code diffs
- TanStack Query for data fetching

**Backend:**
- Node.js with Fastify
- TypeScript
- PostgreSQL with Prisma ORM
- Redis for caching
- Bull for job queue
- Claude API for code analysis

**Infrastructure:**
- Vercel (frontend)
- Railway/AWS (backend)
- AWS RDS (PostgreSQL)
- Redis Cloud (caching)
- GitHub Actions (CI/CD)

## Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL 15+
- Redis
- GitHub OAuth app
- Claude API key

### Local Development

1. **Clone and install:**
```bash
git clone <repo-url>
cd home_portfolio
npm install
```

2. **Setup environment:**
```bash
cp .env.example .env.local
# Edit .env.local with your credentials
```

3. **Setup database:**
```bash
npm run migrate -w database
```

4. **Start development servers:**
```bash
# Terminal 1: Backend
npm run dev:backend

# Terminal 2: Frontend
npm run dev:frontend

# Terminal 3: Redis (if not running as service)
redis-server
```

5. **Access the app:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Health check: http://localhost:3001/health

## Project Structure

```
home_portfolio/
├── frontend/              # Next.js application
│   ├── src/app/          # Pages and layouts
│   ├── src/components/   # React components
│   ├── src/hooks/        # Custom hooks
│   ├── src/lib/          # Utilities and API client
│   └── src/types/        # TypeScript types
├── backend/              # Fastify API
│   ├── src/routes/       # API endpoints
│   ├── src/services/     # Business logic
│   ├── src/middleware/   # Auth, security, etc.
│   ├── src/utils/        # Helpers (queue, WebSocket, etc.)
│   └── src/__tests__/    # Tests
├── database/             # Prisma schema and migrations
├── docs/                 # Documentation
├── .github/workflows/    # CI/CD pipelines
└── CLAUDE.md            # Project overview
```

## API Endpoints

### Authentication
- `GET /auth/github` - Initiate GitHub OAuth
- `GET /auth/callback` - OAuth callback
- `POST /auth/logout` - Logout
- `POST /auth/refresh` - Refresh token
- `GET /auth/me` - Get current user

### Teams
- `GET /teams` - List user's teams
- `POST /teams` - Create team
- `GET /teams/:id` - Get team details
- `POST /teams/:id/repos` - Add repository
- `DELETE /teams/:id/repos/:repoId` - Remove repository

### Pull Requests
- `GET /repos/:repoId/prs` - List PRs
- `GET /prs/:prId` - Get PR details
- `GET /reviews/:reviewId` - Get review results
- `POST /reviews/:reviewId/suggestions/:suggestionId/action` - Approve/dismiss suggestion

### Webhooks
- `POST /webhooks/github` - GitHub webhook handler

## Deployment

### Frontend (Vercel)
```bash
vercel deploy --prod
```

### Backend (Railway)
```bash
railway deploy
```

### Database
```bash
npm run migrate:deploy -w database
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/code_review

# Redis
REDIS_URL=redis://localhost:6379

# GitHub OAuth
GITHUB_CLIENT_ID=your_client_id
GITHUB_CLIENT_SECRET=your_client_secret
GITHUB_CALLBACK_URL=http://localhost:3000/auth/callback
GITHUB_TOKEN=your_personal_access_token

# Claude API
CLAUDE_API_KEY=your_claude_api_key

# JWT
JWT_SECRET=your_jwt_secret

# Server
NODE_ENV=development
BACKEND_PORT=3001
FRONTEND_PORT=3000
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

## Linting & Type Checking

```bash
# Lint code
npm run lint

# Type check
npm run type-check
```

## Monitoring

- **Errors:** Sentry
- **Performance:** DataDog APM
- **Logs:** CloudWatch or Railway logs
- **Uptime:** StatusPage.io

## Security

- GitHub OAuth for authentication
- JWT tokens with refresh rotation
- Rate limiting (100 req/min per user)
- CORS protection
- Input validation with Zod
- Security headers (Helmet)
- CSRF protection
- Audit logging
- Encrypted secrets

## Pricing

- **Free:** 5 repos, 100 reviews/month
- **Pro:** $29/month, unlimited repos
- **Enterprise:** Custom pricing, self-hosted option

## Documentation

- [Architecture](./docs/architecture.md) - System design
- [Database Schema](./docs/database-schema.md) - Data models
- [API Endpoints](./docs/api-endpoints.md) - REST API reference
- [Frontend Structure](./docs/frontend-structure.md) - Component organization
- [Setup Guide](./docs/setup-guide.md) - Local development
- [Deployment](./docs/deployment.md) - Production setup
- [Security](./docs/security.md) - Security practices

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## License

MIT

## Support

For issues and questions, please open a GitHub issue or contact support@codereview.app

---

Built with ❤️ using Claude AI
