export interface Expense {
  id: string;
  amount: number;
  currency: string;
  description: string;
  billingCycle: 'monthly_recurring' | 'annual_recurring' | 'pay_as_you_go';
  nextBillingDate: string | null;
  category: string;
  status: 'active' | 'paused';
  tags: string[];
  totalCreditsPurchased: number | null;
  creditsUsed: number | null;
  warningThresholdPercent: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface Analytics {
  monthlyBurnRate: number;
  projectedAnnualSpend: number;
  categoryBreakdown: CategoryBreakdown[];
  creditMonitors: CreditMonitor[];
  alerts: Alert[];
}

export interface CategoryBreakdown {
  category: string;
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
