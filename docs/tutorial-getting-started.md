# Tutorial: Track Your First Developer Expenses

By the end of this 10-minute walk-through, you'll have the DevExpense Tracker running locally with your own expenses.

## What you'll need

- Node.js 22+ and npm
- Git
- A terminal

## Step 1: Clone and install

```bash
git clone https://github.com/haportech/expense-tracker.git
cd expense-tracker
npm install
```

You'll see npm install dependencies for both the backend (Express, Prisma) and frontend (Next.js, React, Tailwind).

## Step 2: Set up the database

```bash
npm run db:migrate
```

This creates a SQLite database at `apps/backend/prisma/dev.db` with the Expense and Budget tables.

Then seed it with sample data so you can see the dashboard working immediately:

```bash
npm run db:seed
```

You should see:
```
Seeded 5 budgets
Seeded 15 expenses
Database seed complete
```

## Step 3: Start the servers

```bash
npm run dev
```

This starts both servers concurrently:

- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:4000

Wait a few seconds, then open http://localhost:3000 in your browser.

## Step 4: See the dashboard

You'll see three metric cards at the top:

- **Monthly Burn Rate** — ~$598 total monthly spending
- **Projected Annual Spend** — ~$7,174 per year
- **Active Alerts** — 4 warnings (2 budget overruns, 2 low credit balances)

Below that, the **Category Breakdown** shows bars comparing your spending against budgets. The **Credit Monitors** section tracks pay-as-you-go API credits.

The Alerts section flags two issues by default:
- Cloud Hosting at 87% of $100 budget
- OpenRouter at 97% of credits used (critical)

## Step 5: Add your own expense

1. Click **Expenses** in the top nav
2. Click **+ New Expense**
3. Fill in the form:
   - Description: `My Server`
   - Amount: `25`
   - Category: `Cloud Hosting`
   - Billing Cycle: `monthly_recurring`
   - Tags: `my-project, server`
4. Click **Add Expense**

Your expense appears in the table immediately. The dashboard will include it in the next analytics calculation.

## Step 6: Track a pay-as-you-go service

1. Click **+ New Expense**
2. Set Billing Cycle to `pay_as_you_go`
3. Two new fields appear: Total Credits Purchased and Credits Used
4. Fill in:
   - Description: `Replicate API`
   - Amount: `50`
   - Category: `AI APIs`
   - Billing Cycle: `pay_as_you_go`
   - Total Credits Purchased: `200`
   - Credits Used: `45`
5. Click **Add Expense**

The credit monitor will track this service and alert you when credits run low.

## What you built

You now have a running expense tracker with:

- A dashboard showing your real monthly burn rate and annual projections
- The ability to add, edit, and delete expenses across all categories
- Automatic alerts when budgets approach their limits
- Credit tracking for pay-as-you-go API services

### Next steps

- Add budgets for each category from the seed script to set spending targets
- Explore the API directly at http://localhost:4000/api/analytics
- Check the API reference at [api-reference.md](api-reference.md)
- Customize the seed data at `apps/backend/prisma/seed.ts`
