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

## Authentication System

The app uses **Better Auth** for secure authentication with multiple providers:

### Supported Providers
- Email/Password
- GitHub, Google, Facebook, Instagram, LinkedIn, X (Twitter)

### Environment Variables Required
```env
BETTER_AUTH_SECRET=your_32_char_secret
BETTER_AUTH_URL=http://localhost:3000
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### Database Schema
Better Auth uses these tables (auto-created on migrate):
- `User` - User accounts with email, name, image
- `Account` - OAuth provider accounts
- `Session` - Active sessions with expiration
- `VerificationToken` - Email verification tokens

## Quick Start

### One-Command Setup (Windows)
```bash
run.bat
```
This will:
1. Install dependencies
2. Setup database
3. Start frontend (localhost:3000)
4. Start backend (localhost:3001)
5. Open browser

### One-Command Setup (Mac/Linux)
```bash
bash run.sh
```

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

### Better Auth
```env
BETTER_AUTH_SECRET=your_32_char_secret_here
BETTER_AUTH_URL=http://localhost:3000
```

### Database
```env
DATABASE_URL=postgresql://user:password@localhost:5432/code_review
```

### Social OAuth (Optional)
```env
GITHUB_CLIENT_ID=your_client_id
GITHUB_CLIENT_SECRET=your_client_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
FACEBOOK_CLIENT_ID=your_facebook_app_id
FACEBOOK_CLIENT_SECRET=your_facebook_app_secret
INSTAGRAM_CLIENT_ID=your_instagram_app_id
INSTAGRAM_CLIENT_SECRET=your_instagram_app_secret
LINKEDIN_CLIENT_ID=your_linkedin_client_id
LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret
TWITTER_CLIENT_ID=your_twitter_client_id
TWITTER_CLIENT_SECRET=your_twitter_client_secret
```

### Redis
```env
REDIS_URL=redis://localhost:6379
```

### Claude API
```env
CLAUDE_API_KEY=your_claude_api_key
GITHUB_TOKEN=your_github_personal_access_token
```

### JWT
```env
JWT_SECRET=your_jwt_secret
```

### Server
```env
NODE_ENV=development
BACKEND_PORT=3001
FRONTEND_PORT=3000
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
FRONTEND_URL=http://localhost:3000
```

**Note:** See `.env` file for all required variables.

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
