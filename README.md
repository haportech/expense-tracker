# DevExpense Tracker

Track developer expenses across cloud hosting, AI APIs, SaaS subscriptions, domains, and dev tools. Monorepo with Express + Prisma backend and Next.js 15 + Tailwind frontend.

> **Live site:** [expense-tracker.vercel.app](https://expense-tracker.vercel.app) — check the repo README for setup.

## Stack

| Layer | Tech |
|-------|------|
| Backend | Express 4 + TypeScript |
| Database | SQLite via Prisma ORM |
| Frontend | Next.js 15 App Router + Tailwind CSS 3 |
| Monorepo | npm workspaces + concurrently |

## Quick Start

```bash
git clone https://github.com/haportech/expense-tracker.git
cd expense-tracker
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- API health: http://localhost:4000/health

## Project Structure

```
expense-tracker/
├── apps/
│   ├── backend/               # Express API server
│   │   ├── prisma/            # Schema, migrations, seed
│   │   │   ├── schema.prisma  # Expense + Budget models
│   │   │   └── seed.ts        # 15 realistic expenses, 5 budgets
│   │   └── src/
│   │       ├── index.ts       # Server entry, CORS, middleware
│   │       ├── routes/        # expenses.ts, analytics.ts
│   │       ├── services/      # expense.service, analytics.service
│   │       ├── middleware/    # error handler
│   │       └── types/         # Category enums, shared types
│   └── frontend/              # Next.js 15 App Router
│       ├── app/               # / (dashboard), /expenses
│       ├── components/        # MetricCard, ExpenseForm, etc.
│       ├── lib/               # API client
│       └── types/             # Shared frontend types
├── package.json               # Workspace root
└── tsconfig.base.json         # Shared TypeScript config
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start backend + frontend concurrently |
| `npm run build` | Production build both |
| `npm run typecheck` | TypeScript check both workspaces |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:reset` | Reset database & re-run migrations |

## API Reference

See [docs/api-reference.md](docs/api-reference.md) for full endpoint documentation.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/expenses` | List expenses (filterable by category, status, cycle) |
| GET | `/api/expenses/:id` | Get single expense |
| POST | `/api/expenses` | Create expense |
| PUT | `/api/expenses/:id` | Update expense |
| DELETE | `/api/expenses/:id` | Delete expense |
| GET | `/api/analytics` | Compute burn rate, projections, alerts |

## Features

- **Dashboard** — Monthly burn rate, projected annual spend, category breakdown with budget comparison, credit monitors for PAYG services, automated alerts
- **Expense Management** — Full CRUD with 5 categories, 3 billing cycles (monthly/annual/pay-as-you-go), tag support
- **Smart Analytics** — Amortized annual costs, PAYG credit tracking, budget threshold alerts at 80%+, credit warnings at 20% remaining
- **Dark Theme** — Industrial dark claymorphism, clean data cards, no clutter

## Seed Data

15 pre-loaded expenses across all categories:

| Category | Expenses | Monthly Cost |
|----------|----------|--------------|
| Cloud Hosting | Vercel, AWS EC2, S3, DigitalOcean, Cloudflare | $87 |
| AI APIs | OpenAI, Anthropic, OpenRouter | $438 (PAYG) |
| Dev Tools | GitHub Copilot, Linear, Sentry | $44 |
| SaaS | Netlify, Supabase | $27 |
| Domains | Vercel (.com), Namecheap (.dev) | $1.83 (annual/12) |

**Monthly burn rate:** ~$598 | **Projected annual:** ~$7,174
