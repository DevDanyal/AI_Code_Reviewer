# Architecture

## System Overview

```
GitHub/GitLab → Webhook → Backend API → Claude API → Database
                                ↓
                          Queue (Bull)
                                ↓
                          Analysis Engine
                                ↓
                          Frontend (Next.js)
```

## Tech Stack

### Frontend
- **Framework:** Next.js 15 with React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Editor:** Monaco Editor (code diffs)
- **State:** TanStack Query (data fetching)
- **Real-time:** WebSocket for live updates

### Backend
- **Runtime:** Node.js 20+
- **Framework:** Express.js or Fastify
- **Language:** TypeScript
- **Database:** PostgreSQL 15+
- **Cache:** Redis
- **Queue:** Bull (job processing)
- **AI:** Claude API with prompt caching

### Infrastructure
- **Hosting:** Vercel (frontend), AWS/Railway (backend)
- **Database:** AWS RDS or managed PostgreSQL
- **Cache:** Redis Cloud or AWS ElastiCache
- **CI/CD:** GitHub Actions
- **Monitoring:** Sentry, DataDog

## Data Flow

1. **PR Created** → GitHub webhook triggers
2. **Backend receives webhook** → validates, queues analysis job
3. **Analysis job runs** → Claude API analyzes code
4. **Results stored** → PostgreSQL saves suggestions
5. **Frontend notified** → WebSocket pushes update
6. **Developer reviews** → accepts/rejects suggestions
7. **Feedback stored** → AI learns from decisions

## API Architecture

- RESTful endpoints for CRUD operations
- Webhook endpoints for GitHub/GitLab events
- WebSocket for real-time notifications
- Rate limiting per user/team
- JWT authentication

## Database Layers

- **Users & Teams** — authentication, permissions
- **Repositories** — GitHub/GitLab metadata
- **Pull Requests** — PR data, status
- **Reviews** — AI analysis results
- **Suggestions** — individual code issues
- **Audit Log** — compliance tracking

## Scalability

- Async job queue for long-running analysis
- Redis caching for frequently accessed data
- Database indexing on common queries
- CDN for static assets
- Horizontal scaling for backend services
