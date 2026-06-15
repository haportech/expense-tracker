export const CATEGORIES = [
  'Cloud Hosting',
  'AI APIs',
  'SaaS Subscriptions',
  'Domains',
  'Development Tools',
] as const;

export type Category = (typeof CATEGORIES)[number];

export const BILLING_CYCLES = [
  'monthly_recurring',
  'annual_recurring',
  'pay_as_you_go',
] as const;

export type BillingCycle = (typeof BILLING_CYCLES)[number];

export const EXPENSE_STATUSES = ['active', 'paused'] as const;
export type ExpenseStatus = (typeof EXPENSE_STATUSES)[number];

export interface ExpenseInput {
  amount: number;
  currency?: string;
  description: string;
  billingCycle: BillingCycle;
  nextBillingDate?: string;
  category: Category;
  status?: ExpenseStatus;
  tags?: string[];
  totalCreditsPurchased?: number;
  creditsUsed?: number;
  warningThresholdPercent?: number;
}

export interface AnalyticsResult {
  monthlyBurnRate: number;
  projectedAnnualSpend: number;
  categoryBreakdown: CategoryBreakdown[];
  creditMonitors: CreditMonitor[];
  alerts: Alert[];
}

export interface CategoryBreakdown {
  category: Category;
  monthlySpend: number;
  budget: number | null;
  usagePercent: number;
}

export interface CreditMonitor {
  id: string;
  description: string;
  totalCreditsPurchased: number;
  creditsUsed: number;
  creditsRemaining: number;
  usagePercent: number;
  warningThresholdPercent: number;
  isWarning: boolean;
}

export interface Alert {
  type: 'budget_warning' | 'credit_warning';
  severity: 'warning' | 'critical';
  message: string;
  category?: string;
  expenseId?: string;
}
