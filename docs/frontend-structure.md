# Frontend Structure

## Directory Layout

```
frontend/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   ├── dashboard/
│   │   ├── layout.tsx
│   │   ├── page.tsx            # Dashboard home
│   │   ├── repos/
│   │   │   ├── page.tsx        # Repos list
│   │   │   └── [repoId]/
│   │   │       └── prs/
│   │   │           └── [prId]/
│   │   │               └── page.tsx  # PR review page
│   │   └── analytics/
│   │       └── page.tsx        # Analytics dashboard
│   ├── auth/
│   │   ├── login/page.tsx
│   │   └── callback/page.tsx   # OAuth callback
│   └── settings/
│       └── page.tsx            # Team settings
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── pr-review/
│   │   ├── DiffViewer.tsx      # Code diff display
│   │   ├── SuggestionCard.tsx  # Individual suggestion
│   │   └── ReviewPanel.tsx     # Review controls
│   ├── dashboard/
│   │   ├── RepoCard.tsx
│   │   ├── PRList.tsx
│   │   └── StatsCard.tsx
│   └── common/
│       ├── Loading.tsx
│       ├── ErrorBoundary.tsx
│       └── Modal.tsx
├── hooks/
│   ├── useAuth.ts              # Auth context
│   ├── usePR.ts                # PR data fetching
│   └── useWebSocket.ts         # Real-time updates
├── lib/
│   ├── api.ts                  # API client
│   ├── auth.ts                 # Auth utilities
│   └── utils.ts                # Helper functions
├── styles/
│   └── globals.css             # Tailwind config
└── types/
    └── index.ts                # TypeScript types
```

## Key Components

### DiffViewer
- Displays code changes side-by-side
- Syntax highlighting via Monaco
- Inline suggestion markers
- Line number navigation

### SuggestionCard
- Shows AI suggestion with severity badge
- Displays suggested fix
- Approve/dismiss buttons
- Confidence score

### ReviewPanel
- PR metadata (author, branch, status)
- Approve/request changes buttons
- Comment thread
- Review history

## State Management

- **TanStack Query** for server state (PRs, reviews, suggestions)
- **React Context** for auth state
- **Local state** for UI (modals, filters, sorting)

## Styling

- Tailwind CSS for utility classes
- shadcn/ui for pre-built components
- Dark mode by default
- Responsive design (mobile-first)

## Performance

- Code splitting per route
- Image optimization
- Lazy loading for heavy components
- Memoization for expensive renders
