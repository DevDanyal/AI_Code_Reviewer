# Getting Started - Next Steps

## 🎯 Your Next Actions (In Order)

### Step 1: Understand What You Have (5 min)
```bash
# Read these files in order:
1. README.md                    # Project overview
2. PROJECT_SUMMARY.md          # What was built
3. CLAUDE.md                   # Project roadmap
```

### Step 2: Set Up Local Development (15 min)
```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env.local

# 3. Edit .env.local with your credentials
# You'll need:
# - GitHub OAuth app credentials
# - Claude API key
# - PostgreSQL connection string
# - Redis URL
```

### Step 3: Configure External Services (30 min)

#### GitHub OAuth App
1. Go to https://github.com/settings/developers
2. Click "New OAuth App"
3. Fill in:
   - Application name: "Code Review Assistant"
   - Homepage URL: http://localhost:3000
   - Authorization callback URL: http://localhost:3000/auth/callback
4. Copy Client ID and Client Secret to `.env.local`

#### Claude API Key
1. Go to https://console.anthropic.com
2. Create API key
3. Add to `.env.local` as `CLAUDE_API_KEY`

#### PostgreSQL
```bash
# Option 1: Local PostgreSQL
createdb code_review

# Option 2: Docker
docker run --name postgres -e POSTGRES_PASSWORD=password -d postgres:15
```

#### Redis
```bash
# Option 1: Local Redis
redis-server

# Option 2: Docker
docker run --name redis -d redis:7
```

### Step 4: Initialize Database (5 min)
```bash
npm run migrate -w database
```

### Step 5: Start Development (2 min)
```bash
# Terminal 1: Backend
npm run dev:backend

# Terminal 2: Frontend
npm run dev:frontend
```

### Step 6: Test the Application (10 min)
1. Open http://localhost:3000
2. Click "Sign in with GitHub"
3. Authorize the app
4. Create a team
5. Add a repository
6. Create a test PR to trigger analysis

---

## 📋 Checklist Before Deployment

### Local Testing
- [ ] Backend starts without errors
- [ ] Frontend loads at http://localhost:3000
- [ ] GitHub OAuth login works
- [ ] Can create team
- [ ] Can add repository
- [ ] Database migrations run successfully
- [ ] Tests pass: `npm test`
- [ ] No linting errors: `npm run lint`
- [ ] Type checking passes: `npm run type-check`

### Production Deployment
- [ ] GitHub OAuth app created
- [ ] Claude API key obtained
- [ ] PostgreSQL database created (AWS RDS)
- [ ] Redis instance created (Redis Cloud)
- [ ] Environment variables configured
- [ ] GitHub Actions secrets added
- [ ] Vercel account connected
- [ ] Railway account connected
- [ ] Domain configured
- [ ] SSL certificate ready
- [ ] Monitoring setup (Sentry, DataDog)
- [ ] Backups configured

---

## 🚀 Deployment Commands

### Deploy Frontend (Vercel)
```bash
npm install -g vercel
vercel link
vercel deploy --prod
```

### Deploy Backend (Railway)
```bash
npm install -g @railway/cli
railway login
railway deploy
```

### Run Migrations
```bash
npm run migrate:deploy -w database
```

---

## 📚 Key Files to Review

| File | Purpose |
|------|---------|
| `README.md` | Project overview & quick start |
| `CLAUDE.md` | Project roadmap & architecture |
| `docs/architecture.md` | System design |
| `docs/api-endpoints.md` | API reference |
| `docs/deployment.md` | Production setup |
| `docs/security.md` | Security practices |
| `backend/src/server.ts` | Backend entry point |
| `frontend/src/app/layout.tsx` | Frontend entry point |
| `database/prisma/schema.prisma` | Database schema |

---

## 🔧 Common Commands

```bash
# Development
npm run dev                    # Start all dev servers
npm run dev:backend          # Start backend only
npm run dev:frontend         # Start frontend only

# Building
npm run build                # Build all projects
npm run build -w backend     # Build backend only
npm run build -w frontend    # Build frontend only

# Testing
npm test                     # Run all tests
npm run test:coverage        # Run with coverage
npm run lint                 # Lint code
npm run type-check          # Type check

# Database
npm run migrate -w database  # Run migrations
npm run migrate:deploy       # Deploy migrations
npm run seed -w database     # Seed test data

# Deployment
npm run setup               # Initial setup
vercel deploy --prod        # Deploy frontend
railway deploy              # Deploy backend
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000
# Kill it
kill -9 <PID>
```

### Database Connection Error
```bash
# Check PostgreSQL is running
psql -U postgres -d code_review

# Check connection string in .env.local
DATABASE_URL=postgresql://user:password@localhost:5432/code_review
```

### Redis Connection Error
```bash
# Check Redis is running
redis-cli ping
# Should return: PONG
```

### GitHub OAuth Not Working
```bash
# Verify credentials in .env.local
GITHUB_CLIENT_ID=your_client_id
GITHUB_CLIENT_SECRET=your_client_secret
GITHUB_CALLBACK_URL=http://localhost:3000/auth/callback
```

### Claude API Error
```bash
# Verify API key
CLAUDE_API_KEY=sk-ant-...

# Check API key is valid at https://console.anthropic.com
```

---

## 📞 Getting Help

1. **Check Documentation:** `/docs` folder has detailed guides
2. **Read Code Comments:** Code is well-commented
3. **Check Tests:** Tests show how to use APIs
4. **GitHub Issues:** Create an issue for bugs
5. **Discussions:** Start a discussion for questions

---

## 🎯 Success Criteria

You'll know everything is working when:

✅ Backend starts without errors
✅ Frontend loads at http://localhost:3000
✅ Can login with GitHub
✅ Can create a team
✅ Can add a repository
✅ Tests pass
✅ No linting errors
✅ Type checking passes

---

## 📊 Project Stats

- **Lines of Code:** ~5,000+
- **API Endpoints:** 20+
- **Frontend Pages:** 10+
- **Database Models:** 8
- **Test Files:** Multiple
- **Documentation Pages:** 7+
- **Configuration Files:** 10+

---

## 🎉 You're Ready!

Everything is set up and ready to go. Follow the steps above and you'll have a running application in about 1 hour.

**Questions?** Check the documentation in `/docs` or the code comments.

**Ready to deploy?** See `DEPLOYMENT.md` for production setup.

**Need help?** Open a GitHub issue or check the troubleshooting section above.

---

**Good luck! 🚀**

Built with ❤️ using Claude AI
