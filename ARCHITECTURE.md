# Architecture

## Overview

DevExpense Tracker is a two-service monorepo architecture. The backend owns all data and business logic via a REST API. The frontend is a stateless Next.js app that fetches from the API. There is no server-side rendering data coupling — the frontend could be swapped for any HTTP client.

```
┌─────────────────────┐      HTTP/JSON      ┌──────────────────────┐
│  Next.js Frontend   │ ◄──────────────────► │  Express API Server  │
│  :3000              │                      │  :4000               │
│                     │                      │                      │
│  - Dashboard page   │                      │  - CRUD /expenses    │
│  - Expenses page    │                      │  - GET /analytics    │
│  - Metric cards     │                      │  - Prisma ORM        │
│  - Category charts  │                      │  - SQLite DB         │
└─────────────────────┘                      └──────────┬───────────┘
                                                        │
                                                        ▼
                                               ┌──────────────────┐
                                               │   SQLite DB      │
                                               │  prisma/dev.db   │
                                               └──────────────────┘
```

## Backend

### Stack choice: Express over Fastify

Express was chosen over Fastify for this project because it's the most widely understood Node.js framework — zero learning curve for contributors, massive middleware ecosystem, and the performance difference is irrelevant for a SQLite-backed personal tool.

### Layered architecture

```
src/
├── routes/          # HTTP layer — parse requests, return responses
│   ├── expenses.ts   GET/POST/PUT/DELETE /api/expenses
│   └── analytics.ts  GET /api/analytics
├── services/        # Business logic layer
│   ├── expense.service.ts      CRUD + validation
│   └── analytics.service.ts    Burn rate, projections, alerts
├── middleware/       # Cross-cutting concerns
│   └── error.ts      AppError class + global error handler
├── types/           # Shared enums, interfaces, type guards
└── index.ts         # Server bootstrap, CORS, middleware wiring
```

### Validation pattern

Input validation happens at the service layer, not the route layer. This keeps routes thin and testable — the same validation applies regardless of transport (HTTP, CLI, test). `validateExpenseInput()` checks:

- Amount > 0
- Description non-empty
- Category ∈ enum
- Billing cycle ∈ enum
- PAYG fields present when cycle === pay_as_you_go

### Database

SQLite via Prisma. The schema has two models:

- **Expense** — Core entity with amount, category, billing cycle, PAYG tracking fields
- **Budget** — Category-level monthly budgets with configurable alert threshold

SQLite was chosen for zero-infrastructure setup. The trade-off: no concurrent writes, no row-level locking, no network access. Acceptable for a single-user personal tool. For multi-user, swap to PostgreSQL by changing the Prisma datasource — query patterns are identical.

### Analytics engine

The `analytics.service.ts` compute function is the most complex logic. It:

1. Filters to active expenses only
2. For each expense, normalizes to monthly cost:
   - Monthly recurring → face value
   - Annual recurring → /12
   - PAYG → (creditsUsed / totalCredits) × amount (estimates monthly consumption)
3. Aggregates by category
4. Compares against budget table for alert detection
5. Computes credit remaining for PAYG items
6. Returns all as a single response

This runs on every request (no caching). Fine for personal use. A Redis cache layer would be the next optimization for multi-user deployments.

## Frontend

### Component tree

```
layout.tsx
├── Nav (client)           # Top nav with route links
├── page.tsx (dashboard)   # Analytics dashboard (client)
│   ├── MetricCard × 3     # Burn rate, annual, alerts
│   ├── Alerts             # Budget/credit warnings
│   ├── CategoryBreakdown  # Bar chart breakdown
│   └── CreditMonitors     # PAYG usage bars
└── /expenses/page.tsx     # Expense list (client)
    ├── ExpenseForm        # Create/edit form
    ├── Filters            # Category/cycle/status selects
    └── ExpenseTable       # Tabular listing
```

### Data flow

All pages are client components that call the backend API at build/runtime. No data fetching in server components — the analytics data is dynamic per-request, so RSC would add complexity without benefit.

### Styling

Tailwind CSS 3 with a dark claymorphism theme. No component library — all UI is hand-built Tailwind primitives. This keeps the bundle small (102KB first load JS shared) and avoids dependency churn.

### Design decisions

1. **No data tables from UI libraries.** The ExpenseTable is a hand-written `<table>` with Tailwind. Avoids the 30-80KB bloat of AG Grid/React Table for a 15-row table.

2. **Inline form, not modal.** The create/edit form renders inline rather than in a modal. Modals have accessibility issues, z-index fights, and state management complexity. Inline forms are simpler and testable.

3. **Client-side validation mirrors server.** The ExpenseForm checks amount > 0 and PAYG fields before submitting. This catches errors instantly without a round-trip. Server validation acts as the authoritative guard.

## Security notes

- CORS is wide-open (`app.use(cors())`). Acceptable for local dev. Restrict before deploying.
- No authentication. The app has no user model. Personal tool assumption.
- Prisma uses parameterized queries — no SQL injection risk.
- Input validation rejects malformed payloads before touching the database.

See `.gstack/security-reports/` for the full CSO audit.
