# Database Schema

## Tables

### users
```sql
id (UUID, PK)
email (VARCHAR, UNIQUE)
name (VARCHAR)
avatar_url (VARCHAR)
github_id (VARCHAR, UNIQUE)
gitlab_id (VARCHAR, UNIQUE)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### teams
```sql
id (UUID, PK)
name (VARCHAR)
slug (VARCHAR, UNIQUE)
owner_id (UUID, FK → users)
plan (ENUM: free, pro, enterprise)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### team_members
```sql
id (UUID, PK)
team_id (UUID, FK → teams)
user_id (UUID, FK → users)
role (ENUM: admin, reviewer, viewer)
created_at (TIMESTAMP)
```

### repositories
```sql
id (UUID, PK)
team_id (UUID, FK → teams)
github_id (INTEGER)
gitlab_id (INTEGER)
name (VARCHAR)
url (VARCHAR)
language (VARCHAR)
is_active (BOOLEAN)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### pull_requests
```sql
id (UUID, PK)
repo_id (UUID, FK → repositories)
github_pr_id (INTEGER)
gitlab_mr_id (INTEGER)
title (VARCHAR)
description (TEXT)
author_id (UUID, FK → users)
status (ENUM: open, merged, closed)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### reviews
```sql
id (UUID, PK)
pr_id (UUID, FK → pull_requests)
status (ENUM: pending, completed, failed)
analysis_time (INTEGER) -- milliseconds
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

### suggestions
```sql
id (UUID, PK)
review_id (UUID, FK → reviews)
file_path (VARCHAR)
line_number (INTEGER)
type (ENUM: security, performance, quality, style)
severity (ENUM: critical, warning, info)
message (TEXT)
suggested_fix (TEXT)
confidence (FLOAT 0-1)
status (ENUM: pending, approved, dismissed)
created_at (TIMESTAMP)
```

### audit_logs
```sql
id (UUID, PK)
team_id (UUID, FK → teams)
user_id (UUID, FK → users)
action (VARCHAR)
resource_type (VARCHAR)
resource_id (VARCHAR)
changes (JSONB)
created_at (TIMESTAMP)
```

## Indexes

```sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_teams_owner_id ON teams(owner_id);
CREATE INDEX idx_repositories_team_id ON repositories(team_id);
CREATE INDEX idx_pull_requests_repo_id ON pull_requests(repo_id);
CREATE INDEX idx_reviews_pr_id ON reviews(pr_id);
CREATE INDEX idx_suggestions_review_id ON suggestions(review_id);
CREATE INDEX idx_audit_logs_team_id ON audit_logs(team_id);
```

## Migrations

Run with: `npm run migrate`

- `001_initial_schema.sql` — Create all tables
- `002_add_indexes.sql` — Add performance indexes
- `003_add_audit_logs.sql` — Audit trail table
