# API Endpoints

## Authentication

### POST /auth/github
GitHub OAuth callback
```json
Request: { code: string }
Response: { token: string, user: User }
```

### POST /auth/logout
Logout user
```json
Response: { success: boolean }
```

## Teams

### GET /teams
List user's teams
```json
Response: { teams: Team[] }
```

### POST /teams
Create new team
```json
Request: { name: string }
Response: { team: Team }
```

### GET /teams/:teamId
Get team details
```json
Response: { team: Team, members: TeamMember[] }
```

## Repositories

### GET /teams/:teamId/repos
List team repositories
```json
Response: { repos: Repository[] }
```

### POST /teams/:teamId/repos
Add repository
```json
Request: { github_url: string }
Response: { repo: Repository }
```

### DELETE /teams/:teamId/repos/:repoId
Remove repository
```json
Response: { success: boolean }
```

## Pull Requests

### GET /repos/:repoId/prs
List PRs for repository
```json
Response: { prs: PullRequest[] }
```

### GET /prs/:prId
Get PR details with reviews
```json
Response: { pr: PullRequest, reviews: Review[] }
```

## Reviews

### POST /webhooks/github
GitHub webhook for PR events
```json
Request: { action: string, pull_request: object }
Response: { review_id: string }
```

### GET /reviews/:reviewId
Get review results
```json
Response: { review: Review, suggestions: Suggestion[] }
```

### POST /reviews/:reviewId/suggestions/:suggestionId/approve
Approve suggestion
```json
Response: { suggestion: Suggestion }
```

### POST /reviews/:reviewId/suggestions/:suggestionId/dismiss
Dismiss suggestion
```json
Response: { suggestion: Suggestion }
```

## Analytics

### GET /teams/:teamId/analytics
Team analytics dashboard
```json
Response: {
  total_reviews: number,
  bugs_caught: number,
  avg_review_time: number,
  top_issues: Issue[]
}
```

## Settings

### GET /teams/:teamId/settings
Get team settings
```json
Response: { settings: TeamSettings }
```

### PATCH /teams/:teamId/settings
Update team settings
```json
Request: { strictness: string, custom_rules: Rule[] }
Response: { settings: TeamSettings }
```

## Rate Limiting

- 100 requests/minute per user
- 1000 requests/minute per team
- Webhook endpoints: unlimited

## Authentication

All endpoints (except webhooks) require:
```
Authorization: Bearer <JWT_TOKEN>
```

## Error Responses

```json
{
  "error": "error_code",
  "message": "Human readable message",
  "status": 400
}
```
