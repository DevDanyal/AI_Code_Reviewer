# Deployment Guide

## Prerequisites

- Vercel account (for frontend)
- Railway or AWS account (for backend)
- AWS RDS PostgreSQL instance
- Redis Cloud or AWS ElastiCache
- GitHub repository with secrets configured

## Environment Variables

Set these secrets in GitHub Actions:

```
VERCEL_TOKEN - Vercel API token
RAILWAY_TOKEN - Railway API token
DATABASE_URL - Production PostgreSQL connection string
REDIS_URL - Production Redis connection string
GITHUB_CLIENT_ID - GitHub OAuth app client ID
GITHUB_CLIENT_SECRET - GitHub OAuth app client secret
GITHUB_TOKEN - GitHub personal access token
CLAUDE_API_KEY - Claude API key
JWT_SECRET - JWT signing secret (generate with: openssl rand -base64 32)
SLACK_WEBHOOK - Slack webhook for notifications (optional)
```

## Deployment Steps

### 1. Frontend (Vercel)

```bash
# Connect repo to Vercel
vercel link

# Deploy
vercel deploy --prod
```

### 2. Backend (Railway)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Deploy
railway deploy
```

### 3. Database

```bash
# Create RDS instance
aws rds create-db-instance \
  --db-instance-identifier code-review-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username admin \
  --master-user-password <password>

# Run migrations
npm run migrate:deploy -w database
```

### 4. Redis

```bash
# Create ElastiCache cluster
aws elasticache create-cache-cluster \
  --cache-cluster-id code-review-cache \
  --engine redis \
  --cache-node-type cache.t3.micro
```

## Monitoring

- **Errors:** Sentry dashboard
- **Performance:** DataDog APM
- **Logs:** CloudWatch or Railway logs
- **Uptime:** StatusPage.io

## Rollback

```bash
# Revert to previous deployment
vercel rollback

# Or redeploy specific commit
vercel deploy --prod --target production
```

## Security Checklist

- [ ] Enable HTTPS/TLS
- [ ] Configure WAF rules
- [ ] Enable database encryption
- [ ] Rotate secrets monthly
- [ ] Enable audit logging
- [ ] Set up DDoS protection
- [ ] Configure backup retention
- [ ] Enable database backups
