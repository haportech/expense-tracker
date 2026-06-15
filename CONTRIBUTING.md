# Contributing

## Getting started

```bash
git clone https://github.com/haportech/expense-tracker.git
cd expense-tracker
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

## Development workflow

1. Create a branch from `main`
2. Make your changes
3. Run `npm run typecheck` — TypeScript must pass clean
4. Run `npm run build` — both workspaces must build
5. Commit with descriptive messages
6. Open a PR

## Code conventions

- TypeScript strict mode everywhere. No `any` unless unavoidable.
- Backend: service layer for logic, routes for HTTP, middleware for cross-cutting.
- Frontend: client components for interactive pages, Tailwind for styling.
- Component Tailwind classes ordered: layout → appearance → interaction.
- One concern per file. If a function grows beyond responsibility, split it.

## Testing

Currently no test framework. Run:

```bash
# Type check
npm run typecheck

# Manual smoke test
npm run dev
curl http://localhost:4000/health
curl http://localhost:4000/api/analytics | jq .
```

Test framework bootstrap is tracked for a future PR.

## Database changes

```bash
# After modifying prisma/schema.prisma
npm run db:migrate -w apps/backend

# Re-seed
npm run db:seed -w apps/backend

# Full reset
npm run db:reset -w apps/backend
```

## QA process

Before merging, run:

```bash
# Quick smoke test
npm run build
npm run typecheck

# Full QA (requires servers running)
/qa

# Security audit
/cso
```

## PR checklist

- [ ] TypeScript compiles with no errors
- [ ] Both workspaces build
- [ ] New API endpoints have validation
- [ ] Frontend handles loading, empty, and error states
- [ ] No hardcoded secrets committed
