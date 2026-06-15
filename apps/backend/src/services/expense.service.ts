import { PrismaClient } from '@prisma/client';
import { ExpenseInput, CATEGORIES, BILLING_CYCLES, EXPENSE_STATUSES } from '../types/index.js';
import { AppError } from '../middleware/error.js';

const prisma = new PrismaClient();

function validateExpenseInput(data: ExpenseInput): void {
  if (!data.amount || data.amount <= 0) {
    throw new AppError(400, 'Amount must be a positive number');
  }
  if (!data.description?.trim()) {
    throw new AppError(400, 'Description is required');
  }
  if (!BILLING_CYCLES.includes(data.billingCycle)) {
    throw new AppError(400, `Billing cycle must be one of: ${BILLING_CYCLES.join(', ')}`);
  }
  if (!CATEGORIES.includes(data.category as any)) {
    throw new AppError(400, `Category must be one of: ${CATEGORIES.join(', ')}`);
  }
  if (data.status && !EXPENSE_STATUSES.includes(data.status)) {
    throw new AppError(400, `Status must be one of: ${EXPENSE_STATUSES.join(', ')}`);
  }
  if (data.billingCycle === 'pay_as_you_go') {
    if (data.totalCreditsPurchased == null || data.totalCreditsPurchased <= 0) {
      throw new AppError(400, 'totalCreditsPurchased is required for pay_as_you_go expenses');
    }
  }
}

export const expenseService = {
  async list(params: {
    category?: string;
    status?: string;
    billingCycle?: string;
  }) {
    const where: Record<string, string> = {};
    if (params.category) where.category = params.category;
    if (params.status) where.status = params.status;
    if (params.billingCycle) where.billingCycle = params.billingCycle;

    const expenses = await prisma.expense.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return expenses.map((e) => ({
      ...e,
      tags: JSON.parse(e.tags),
    }));
  },

  async getById(id: string) {
    const expense = await prisma.expense.findUnique({ where: { id } });
    if (!expense) throw new AppError(404, 'Expense not found');
    return { ...expense, tags: JSON.parse(expense.tags) };
  },

  async create(data: ExpenseInput) {
    validateExpenseInput(data);
    const expense = await prisma.expense.create({
      data: {
        amount: data.amount,
        currency: data.currency ?? 'USD',
        description: data.description,
        billingCycle: data.billingCycle,
        nextBillingDate: data.nextBillingDate
          ? new Date(data.nextBillingDate)
          : null,
        category: data.category,
        status: data.status ?? 'active',
        tags: JSON.stringify(data.tags ?? []),
        totalCreditsPurchased: data.totalCreditsPurchased ?? null,
        creditsUsed: data.creditsUsed ?? null,
        warningThresholdPercent: data.warningThresholdPercent ?? 20,
      },
    });
    return { ...expense, tags: JSON.parse(expense.tags) };
  },

  async update(id: string, data: Partial<ExpenseInput>) {
    const existing = await prisma.expense.findUnique({ where: { id } });
    if (!existing) throw new AppError(404, 'Expense not found');

    const updateData: Record<string, unknown> = {};
    if (data.amount !== undefined) updateData.amount = data.amount;
    if (data.currency !== undefined) updateData.currency = data.currency;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.billingCycle !== undefined) updateData.billingCycle = data.billingCycle;
    if (data.nextBillingDate !== undefined) {
      updateData.nextBillingDate = new Date(data.nextBillingDate);
    }
    if (data.category !== undefined) updateData.category = data.category;
    if (data.status !== undefined) updateData.status = data.status;
    if (data.tags !== undefined) updateData.tags = JSON.stringify(data.tags);
    if (data.totalCreditsPurchased !== undefined) {
      updateData.totalCreditsPurchased = data.totalCreditsPurchased;
    }
    if (data.creditsUsed !== undefined) updateData.creditsUsed = data.creditsUsed;
    if (data.warningThresholdPercent !== undefined) {
      updateData.warningThresholdPercent = data.warningThresholdPercent;
    }

    const expense = await prisma.expense.update({
      where: { id },
      data: updateData,
    });
    return { ...expense, tags: JSON.parse(expense.tags) };
  },

  async delete(id: string) {
    const existing = await prisma.expense.findUnique({ where: { id } });
    if (!existing) throw new AppError(404, 'Expense not found');
    await prisma.expense.delete({ where: { id } });
  },
};
