# Database

This directory contains the Prisma schema and migrations for the Code Review Assistant.

## Setup

```bash
# Install dependencies
npm install -w database

# Create .env file with DATABASE_URL
cp ../.env.example ../.env.local

# Run migrations
npm run migrate -w database

# View database in Prisma Studio
npm run studio -w database

# Seed test data
npm run seed -w database
```

## Schema

The database includes the following models:

- **User** - GitHub/GitLab users
- **Team** - Teams that own repositories
- **TeamMember** - Team membership with roles
- **Repository** - GitHub/GitLab repositories
- **PullRequest** - Pull requests/merge requests
- **Review** - Code review analysis results
- **Suggestion** - Individual code suggestions
- **AuditLog** - Compliance and audit trail

## Migrations

Migrations are automatically created when you run `npm run migrate -w database`.

To deploy migrations in production:
```bash
npm run migrate:deploy -w database
```
