'use client';

import { FormEvent, useState } from 'react';
import { Expense } from '@/types';
import { api } from '@/lib/api';

const CATEGORIES = [
  'Cloud Hosting',
  'AI APIs',
  'SaaS Subscriptions',
  'Domains',
  'Development Tools',
] as const;

const BILLING_CYCLES = [
  'monthly_recurring',
  'annual_recurring',
  'pay_as_you_go',
] as const;

interface Props {
  onCreated: () => void;
  edit?: Expense;
  onCancel?: () => void;
}

export default function ExpenseForm({ onCreated, edit, onCancel }: Props) {
  const [form, setForm] = useState<{
    amount: number;
    description: string;
    billingCycle: 'monthly_recurring' | 'annual_recurring' | 'pay_as_you_go';
    category: string;
    status: string;
    currency: string;
    nextBillingDate: string;
    tags: string;
  }>({
    amount: edit?.amount ?? 0,
    description: edit?.description ?? '',
    billingCycle: edit?.billingCycle ?? 'monthly_recurring',
    category: edit?.category ?? CATEGORIES[0],
    status: edit?.status ?? 'active',
    currency: edit?.currency ?? 'USD',
    nextBillingDate: edit?.nextBillingDate
      ? edit.nextBillingDate.slice(0, 10)
      : '',
    tags: edit?.tags?.join(', ') ?? '',
  });
  const [paygoFields, setPaygoFields] = useState({
    totalCreditsPurchased: edit?.totalCreditsPurchased ?? 0,
    creditsUsed: edit?.creditsUsed ?? 0,
    warningThresholdPercent: edit?.warningThresholdPercent ?? 20,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isPaygo = form.billingCycle === 'pay_as_you_go';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    if (form.amount <= 0) {
      setError('Amount must be a positive number');
      setSubmitting(false);
      return;
    }

    if (isPaygo && (!paygoFields.totalCreditsPurchased || paygoFields.totalCreditsPurchased <= 0)) {
      setError('Total credits purchased is required for pay-as-you-go expenses');
      setSubmitting(false);
      return;
    }

    try {
      const payload: Record<string, unknown> = {
        amount: form.amount,
        description: form.description,
        billingCycle: form.billingCycle,
        category: form.category,
        status: form.status,
        currency: form.currency,
        tags: form.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      };

      if (form.nextBillingDate) {
        payload.nextBillingDate = form.nextBillingDate;
      }

      if (isPaygo) {
        payload.totalCreditsPurchased = paygoFields.totalCreditsPurchased;
        payload.creditsUsed = paygoFields.creditsUsed;
        payload.warningThresholdPercent = paygoFields.warningThresholdPercent;
      }

      if (edit) {
        await api.expenses.update(edit.id, payload);
      } else {
        await api.expenses.create(payload);
      }

      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save expense');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-gray-800 bg-gray-900/50 p-4"
    >
      <h3 className="mb-3 text-sm font-semibold text-gray-300">
        {edit ? 'Edit Expense' : 'Add Expense'}
      </h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-gray-500">
            Description
          </label>
          <input
            type="text"
            required
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="mt-1 w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-1.5 text-sm text-gray-200 placeholder-gray-600 focus:border-emerald-500 focus:outline-none"
            placeholder="Vercel Pro"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500">
            Amount ($)
          </label>
          <input
            type="number"
            required
            min={0}
            step={0.01}
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: parseFloat(e.target.value) })
            }
            className="mt-1 w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-1.5 text-sm text-gray-200 focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500">
            Category
          </label>
          <select
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
            className="mt-1 w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-1.5 text-sm text-gray-200 focus:border-emerald-500 focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500">
            Billing Cycle
          </label>
          <select
            value={form.billingCycle}
            onChange={(e) =>
              setForm({ ...form, billingCycle: e.target.value as 'monthly_recurring' | 'annual_recurring' | 'pay_as_you_go' })
            }
            className="mt-1 w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-1.5 text-sm text-gray-200 focus:border-emerald-500 focus:outline-none"
          >
            {BILLING_CYCLES.map((c) => (
              <option key={c} value={c}>
                {c.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>
        {isPaygo && (
          <>
            <div>
              <label className="block text-xs font-medium text-gray-500">
                Total Credits Purchased
              </label>
              <input
                type="number"
                required
                min={0}
                value={paygoFields.totalCreditsPurchased}
                onChange={(e) =>
                  setPaygoFields({
                    ...paygoFields,
                    totalCreditsPurchased: parseFloat(e.target.value),
                  })
                }
                className="mt-1 w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-1.5 text-sm text-gray-200 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500">
                Credits Used
              </label>
              <input
                type="number"
                required
                min={0}
                value={paygoFields.creditsUsed}
                onChange={(e) =>
                  setPaygoFields({
                    ...paygoFields,
                    creditsUsed: parseFloat(e.target.value),
                  })
                }
                className="mt-1 w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-1.5 text-sm text-gray-200 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </>
        )}
        <div>
          <label className="block text-xs font-medium text-gray-500">
            Next Billing Date
          </label>
          <input
            type="date"
            value={form.nextBillingDate}
            onChange={(e) =>
              setForm({ ...form, nextBillingDate: e.target.value })
            }
            className="mt-1 w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-1.5 text-sm text-gray-200 focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500">
            Tags (comma separated)
          </label>
          <input
            type="text"
            value={form.tags}
            onChange={(e) =>
              setForm({ ...form, tags: e.target.value })
            }
            className="mt-1 w-full rounded-md border border-gray-700 bg-gray-800 px-2.5 py-1.5 text-sm text-gray-200 placeholder-gray-600 focus:border-emerald-500 focus:outline-none"
            placeholder="vercel, hosting"
          />
        </div>
      </div>
      {error && (
        <p className="mt-2 rounded-md bg-red-950/30 px-3 py-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
      <div className="mt-3 flex justify-end gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-gray-700 px-3 py-1.5 text-xs font-medium text-gray-400 transition-colors hover:border-gray-600 hover:text-gray-200"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-500 disabled:opacity-50"
        >
          {submitting ? 'Saving...' : edit ? 'Update' : 'Add Expense'}
        </button>
      </div>
    </form>
  );
}
