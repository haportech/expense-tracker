import { PrismaClient } from '@prisma/client';
import {
  Category,
  CATEGORIES,
  AnalyticsResult,
  CreditMonitor,
  Alert,
} from '../types/index.js';

const prisma = new PrismaClient();

export const analyticsService = {
  async compute(): Promise<AnalyticsResult> {
    const expenses = await prisma.expense.findMany({
      where: { status: 'active' },
    });
    const budgets = await prisma.budget.findMany();

    const budgetMap = new Map(
      budgets.map((b) => [b.category, b])
    );

    // Calculate monthly burn rate
    let monthlyBurnRate = 0;
    const categoryMap = new Map<string, number>();

    for (const expense of expenses) {
      let monthlyCost = 0;

      switch (expense.billingCycle) {
        case 'monthly_recurring':
          monthlyCost = expense.amount;
          break;
        case 'annual_recurring':
          monthlyCost = expense.amount / 12;
          break;
        case 'pay_as_you_go':
          // For pay-as-you-go, assume average monthly spend based on used credits
          // If credits are tracked, estimate monthly consumption
          if (expense.totalCreditsPurchased && expense.creditsUsed != null) {
            // Assume credits were purchased for 30-day usage
            monthlyCost = (expense.creditsUsed / expense.totalCreditsPurchased) * expense.amount;
          }
          break;
      }

      monthlyBurnRate += monthlyCost;
      const current = categoryMap.get(expense.category) ?? 0;
      categoryMap.set(expense.category, current + monthlyCost);
    }

    // Category breakdown with budget comparison
    const categoryBreakdown = CATEGORIES.map((cat: Category) => {
      const monthlySpend = categoryMap.get(cat) ?? 0;
      const budget = budgetMap.get(cat);
      const budgetAmount = budget?.amount ?? null;
      const usagePercent = budgetAmount && budgetAmount > 0
        ? (monthlySpend / budgetAmount) * 100
        : 0;

      return {
        category: cat,
        monthlySpend: Math.round(monthlySpend * 100) / 100,
        budget: budgetAmount,
        usagePercent: Math.round(usagePercent * 100) / 100,
      };
    });

    // Credit monitors for pay-as-you-go expenses
    const paygoExpenses = expenses.filter(
      (e) => e.billingCycle === 'pay_as_you_go'
    );

    const creditMonitors: CreditMonitor[] = paygoExpenses.map((e) => {
      const total = e.totalCreditsPurchased ?? 0;
      const used = e.creditsUsed ?? 0;
      const remaining = total - used;
      const usagePercent = total > 0 ? (used / total) * 100 : 0;
      const threshold = e.warningThresholdPercent ?? 20;
      const isWarning = remaining <= (total * threshold) / 100;

      return {
        id: e.id,
        description: e.description,
        totalCreditsPurchased: total,
        creditsUsed: used,
        creditsRemaining: remaining,
        usagePercent: Math.round(usagePercent * 100) / 100,
        warningThresholdPercent: threshold,
        isWarning,
      };
    });

    // Alerts
    const alerts: Alert[] = [];

    for (const breakdown of categoryBreakdown) {
      if (
        breakdown.budget &&
        breakdown.usagePercent >= (budgetMap.get(breakdown.category)?.alertThresholdPercent ?? 80)
      ) {
        alerts.push({
          type: 'budget_warning',
          severity: breakdown.usagePercent >= 90 ? 'critical' : 'warning',
          message: `${breakdown.category} spend is at ${breakdown.usagePercent}% of monthly budget ($${breakdown.monthlySpend} / $${breakdown.budget})`,
          category: breakdown.category,
        });
      }
    }

    for (const monitor of creditMonitors) {
      if (monitor.isWarning) {
        alerts.push({
          type: 'credit_warning',
          severity:
            monitor.usagePercent >= 90 ? 'critical' : 'warning',
          message: `${monitor.description} has ${monitor.creditsRemaining} credits remaining (${monitor.usagePercent}% used)`,
          expenseId: monitor.id,
        });
      }
    }

    return {
      monthlyBurnRate: Math.round(monthlyBurnRate * 100) / 100,
      projectedAnnualSpend: Math.round(monthlyBurnRate * 12 * 100) / 100,
      categoryBreakdown,
      creditMonitors,
      alerts,
    };
  },
};
