# API Reference

Base URL: `http://localhost:4000/api`

All endpoints return JSON. Errors return `{ "error": "message" }`.

---

## Expenses

### `GET /expenses`

List all expenses, optionally filtered.

**Query parameters:**

| Param | Type | Description |
|-------|------|-------------|
| `category` | string | Filter by category. One of: `Cloud Hosting`, `AI APIs`, `SaaS Subscriptions`, `Domains`, `Development Tools` |
| `status` | string | Filter by status: `active`, `paused` |
| `billingCycle` | string | Filter by cycle: `monthly_recurring`, `annual_recurring`, `pay_as_you_go` |

**Response:** `200` — array of Expense objects.

```json
[
  {
    "id": "cmqetxe8c000io24nrzbdhu4n",
    "amount": 20,
    "currency": "USD",
    "description": "Vercel Pro Hosting",
    "billingCycle": "monthly_recurring",
    "nextBillingDate": "2026-07-15T00:00:00.000Z",
    "category": "Cloud Hosting",
    "status": "active",
    "tags": ["vercel", "hosting"],
    "totalCreditsPurchased": null,
    "creditsUsed": null,
    "warningThresholdPercent": null,
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

### `GET /expenses/:id`

Get a single expense by ID.

**Response:** `200` — single Expense object.
**Error:** `404` — `{ "error": "Expense not found" }`

### `POST /expenses`

Create a new expense.

**Request body:**

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `amount` | number | yes | — | Positive number |
| `description` | string | yes | — | Max 256 chars |
| `billingCycle` | string | yes | — | `monthly_recurring`, `annual_recurring`, or `pay_as_you_go` |
| `category` | string | yes | — | One of the 5 global categories |
| `currency` | string | no | `"USD"` | ISO currency code |
| `status` | string | no | `"active"` | `active` or `paused` |
| `nextBillingDate` | string | no | null | ISO 8601 date |
| `tags` | string[] | no | `[]` | String array |
| `totalCreditsPurchased` | number | if PAYG | null | Required when billingCycle is `pay_as_you_go` |
| `creditsUsed` | number | no | null | Credits consumed so far |
| `warningThresholdPercent` | number | no | `20` | Alert when remaining drops below this % |

**Response:** `201` — created Expense object.
**Error:** `400` — validation error message.

### `PUT /expenses/:id`

Update an existing expense. Partial updates supported — send only changed fields.

**Response:** `200` — updated Expense object.
**Error:** `404` — expense not found.

### `DELETE /expenses/:id`

Delete an expense.

**Response:** `204` — no content.
**Error:** `404` — expense not found.

---

## Analytics

### `GET /analytics`

Compute dashboard metrics from active expenses.

**Response:** `200`

```json
{
  "monthlyBurnRate": 597.83,
  "projectedAnnualSpend": 7174.0,
  "categoryBreakdown": [
    {
      "category": "Cloud Hosting",
      "monthlySpend": 87,
      "budget": 100,
      "usagePercent": 87
    }
  ],
  "creditMonitors": [
    {
      "id": "cmq...",
      "description": "OpenAI API Credits",
      "totalCreditsPurchased": 500,
      "creditsUsed": 420,
      "creditsRemaining": 80,
      "usagePercent": 84,
      "warningThresholdPercent": 20,
      "isWarning": true
    }
  ],
  "alerts": [
    {
      "type": "budget_warning",
      "severity": "warning",
      "message": "Cloud Hosting spend is at 87% of monthly budget ($87 / $100)",
      "category": "Cloud Hosting"
    }
  ]
}
```

### Metrics calculation

| Metric | Formula |
|--------|---------|
| Monthly burn rate | Sum of monthly costs + (annual costs / 12) + estimated PAYG consumption |
| Projected annual spend | monthlyBurnRate × 12 |
| Category spend | Sum of all active expenses in category, normalized to monthly |
| Budget usage % | (categorySpend / categoryBudget) × 100 |
| Credits remaining | totalCreditsPurchased - creditsUsed |
| Alert: budget | Triggered when usagePercent ≥ alertThresholdPercent (default 80%) |
| Alert: credit | Triggered when remaining ≤ totalCredits × (warningThresholdPercent / 100) |

---

## Categories

Exactly 5 global categories, enforced server-side:

```typescript
const CATEGORIES = [
  'Cloud Hosting',
  'AI APIs',
  'SaaS Subscriptions',
  'Domains',
  'Development Tools',
] as const;
```

## Billing Cycles

```typescript
const BILLING_CYCLES = [
  'monthly_recurring',   // Fixed monthly cost
  'annual_recurring',    // Annual cost (amortized /12 in analytics)
  'pay_as_you_go',       // Credit-based usage tracking
] as const;
```
