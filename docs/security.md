# Security

## Authentication

### OAuth 2.0 Flow
- GitHub/GitLab OAuth for user login
- JWT tokens for API authentication
- Refresh tokens stored in secure HTTP-only cookies
- Token expiration: 1 hour (access), 7 days (refresh)

### Password Security
- Bcrypt hashing (12 rounds)
- No plaintext passwords stored
- Password reset via email verification

## Token Management

```typescript
// JWT payload
{
  sub: user_id,
  team_id: team_id,
  role: "admin" | "reviewer" | "viewer",
  iat: issued_at,
  exp: expiration
}
```

### Token Storage
- Access token: Memory (cleared on logout)
- Refresh token: HTTP-only cookie (secure, sameSite=strict)
- Never store tokens in localStorage

## Authorization

### Role-Based Access Control (RBAC)
- **Admin:** Full team access, manage members, billing
- **Reviewer:** View/approve PRs, configure rules
- **Viewer:** Read-only access to reviews

### Resource-Level Checks
```typescript
// Verify user owns resource before returning
if (resource.team_id !== user.team_id) {
  throw new UnauthorizedError();
}
```

## Input Validation

### Frontend
- Sanitize user input with DOMPurify
- Validate file uploads (size, type)
- Rate limit form submissions

### Backend
- Validate all request payloads with Zod/Joi
- Reject oversized requests (>10MB)
- Sanitize database queries (parameterized)

## API Security

### Rate Limiting
```typescript
// Per-user: 100 req/min
// Per-team: 1000 req/min
// Per-IP: 1000 req/min
```

### CORS
```typescript
// Allow only trusted origins
cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
})
```

### HTTPS
- Enforce HTTPS in production
- HSTS header: `max-age=31536000`
- Redirect HTTP → HTTPS

## Data Protection

### Encryption at Rest
- Database: AES-256 encryption
- Sensitive fields: encrypted (API keys, tokens)
- Backups: encrypted in S3

### Encryption in Transit
- TLS 1.3 for all connections
- Certificate pinning for API calls

### Data Retention
- User data: retained until account deletion
- Audit logs: 90 days retention
- Backups: 30 days retention

## Secrets Management

### Environment Variables
- Never commit `.env` files
- Use `.env.example` for documentation
- Rotate secrets monthly

### Secret Storage
- Production: AWS Secrets Manager
- Development: `.env.local` (gitignored)
- CI/CD: GitHub Secrets

## Webhook Security

### GitHub Webhook Validation
```typescript
// Verify X-Hub-Signature-256 header
const signature = crypto
  .createHmac('sha256', WEBHOOK_SECRET)
  .update(body)
  .digest('hex');

if (signature !== header) {
  throw new UnauthorizedError();
}
```

### Webhook Timeout
- Max 30 seconds processing time
- Async job queue for long operations
- Retry failed webhooks (exponential backoff)

## Dependency Security

### Vulnerability Scanning
```bash
npm audit
npm audit fix
```

### Dependency Updates
- Weekly security updates
- Monthly feature updates
- Pin exact versions in package-lock.json

## Logging & Monitoring

### What to Log
- Authentication attempts (success/failure)
- Authorization failures
- API errors and exceptions
- Sensitive operations (delete, export)

### What NOT to Log
- Passwords, tokens, API keys
- Personal data (emails, names)
- Full request/response bodies

### Log Retention
- Application logs: 30 days
- Audit logs: 90 days
- Error logs: 7 days

## Compliance

### GDPR
- User data export on request
- Right to deletion (anonymize data)
- Privacy policy and consent

### SOC 2
- Audit logging enabled
- Access controls documented
- Incident response plan

### HIPAA (if handling health data)
- Encryption at rest and in transit
- Access logging
- Business Associate Agreement (BAA)

## Security Checklist

- [ ] All endpoints require authentication
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] Secrets not in version control
- [ ] HTTPS enforced
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS prevention (output encoding)
- [ ] CSRF tokens on state-changing requests
- [ ] Audit logging enabled
- [ ] Error messages don't leak sensitive info
- [ ] Dependencies scanned for vulnerabilities
