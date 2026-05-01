# AI Code Review Assistant

A modern, professional SaaS app that uses Claude AI to automatically review pull requests, catch bugs, and enforce coding standards.

## Quick Start

- **Tech Stack:** Next.js 15, Node.js, PostgreSQL, Claude API
- **Model:** Claude 3.5 Sonnet (code analysis)
- **Deployment:** SaaS (Vercel/AWS), self-hosted option later
- **Monetization:** Freemium (free tier: 5 repos, Pro: $29/month)

## Project Structure

```
home_portfolio/
├── docs/                    # Detailed documentation
├── frontend/               # Next.js app
├── backend/                # Node.js API
├── database/               # Schema & migrations
└── CLAUDE.md              # This file
```

## Documentation

- [Architecture](./docs/architecture.md) — System design, tech stack, data flow
- [Database Schema](./docs/database-schema.md) — Tables, relationships, migrations
- [API Endpoints](./docs/api-endpoints.md) — All backend routes and webhooks
- [Frontend Structure](./docs/frontend-structure.md) — Components, pages, state management
- [Setup Guide](./docs/setup-guide.md) — Local dev environment, env vars
- [Deployment](./docs/deployment.md) — Production setup, CI/CD, monitoring
- [Security](./docs/security.md) — Auth, token storage, rate limiting, CORS

## Key Features

1. **Intelligent Code Analysis** — Security, performance, quality checks
2. **Smart Suggestions** — Inline fixes, severity scoring, learning
3. **Team Collaboration** — Slack/Teams integration, custom rules, metrics
4. **Enterprise Ready** — SSO, compliance reports, self-hosted option

## Development Workflow

- Create feature branches from `main`
- All PRs require code review
- Tests must pass before merge
- Docs updated with each feature

## Current Status

- [ ] Project initialized
- [ ] Backend setup
- [ ] Frontend setup
- [ ] Database schema
- [ ] GitHub integration
- [ ] Claude API integration
- [ ] MVP launch

---

**Last updated:** 2026-05-01
