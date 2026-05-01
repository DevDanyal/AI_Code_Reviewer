# Deployment

## Production Environment

### Frontend Deployment (Vercel)

```bash
# Connect repo to Vercel
vercel link

# Deploy
vercel deploy --prod

# Environment variables in Vercel dashboard
NEXT_PUBLIC_API_URL=https://api.codereview.app
```

### Backend Deployment (AWS/Railway)

```bash
# Build Docker image
docker build -t code-review-api .

# Push to registry
docker push your-registry/code-review-api:latest

# Deploy to AWS ECS or Railway
railway deploy
```

### Database (AWS RDS)

```bash
# Create RDS instance
aws rds create-db-instance \
  --db-instance-identifier code-review-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username admin \
  --master-user-password <password>

# Run migrations
npm run migrate -- --database-url <RDS_URL>
```

### Redis (AWS ElastiCache)

```bash
# Create ElastiCache cluster
aws elasticache create-cache-cluster \
  --cache-cluster-id code-review-cache \
  --engine redis \
  --cache-node-type cache.t3.micro
```

## CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm test
      - run: npm run lint

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: vercel deploy --prod --token ${{ secrets.VERCEL_TOKEN }}
```

## Monitoring & Logging

### Sentry (Error Tracking)

```bash
npm install @sentry/nextjs @sentry/node
```

### DataDog (Performance Monitoring)

```bash
npm install dd-trace
```

### Logs

- Frontend: Vercel logs
- Backend: CloudWatch or DataDog
- Database: RDS logs

## Scaling

- **Frontend:** Vercel auto-scales
- **Backend:** ECS auto-scaling groups
- **Database:** RDS read replicas
- **Cache:** ElastiCache cluster mode

## Backup & Recovery

```bash
# Daily RDS snapshots (automated)
# Weekly backup to S3
aws s3 sync /backups s3://code-review-backups/

# Restore from snapshot
aws rds restore-db-instance-from-db-snapshot \
  --db-instance-identifier code-review-db-restored \
  --db-snapshot-identifier <snapshot-id>
```

## Security Checklist

- [ ] Enable HTTPS/TLS
- [ ] Set up WAF rules
- [ ] Enable database encryption
- [ ] Rotate secrets monthly
- [ ] Enable audit logging
- [ ] Set up DDoS protection
