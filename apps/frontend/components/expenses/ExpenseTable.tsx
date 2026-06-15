'use client';

import { Expense } from '@/types';
import { api } from '@/lib/api';

interface Props {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDeleted: () => void;
}

const cycleLabels: Record<string, string> = {
  monthly_recurring: 'Monthly',
  annual_recurring: 'Annual',
  pay_as_you_go: 'PAYG',
};

export default function ExpenseTable({
  expenses,
  onEdit,
  onDeleted,
}: Props) {
  const handleDelete = async (id: string, description: string) => {
    if (!confirm(`Delete "${description}"?`)) return;
    try {
      await api.expenses.delete(id);
      onDeleted();
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  if (expenses.length === 0) {
    return (
      <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-6 text-center text-sm text-gray-600">
        No expenses yet. Add one above.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-800">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-gray-800 bg-gray-900/80 text-xs uppercase tracking-wider text-gray-500">
            <th className="px-3 py-2 font-medium">Description</th>
            <th className="px-3 py-2 font-medium">Amount</th>
            <th className="px-3 py-2 font-medium">Category</th>
            <th className="px-3 py-2 font-medium">Cycle</th>
            <th className="px-3 py-2 font-medium">Status</th>
            <th className="px-3 py-2 font-medium">Tags</th>
            <th className="px-3 py-2 font-medium" />
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800/50">
          {expenses.map((expense) => (
            <tr
              key={expense.id}
              className="transition-colors hover:bg-gray-800/30"
            >
              <td className="px-3 py-2.5 text-gray-200">
                {expense.description}
              </td>
              <td className="px-3 py-2.5 font-mono text-gray-100">
                ${expense.amount.toFixed(2)}
              </td>
              <td className="px-3 py-2.5 text-gray-400">
                {expense.category}
              </td>
              <td className="px-3 py-2.5">
                <span className="rounded bg-gray-800 px-1.5 py-0.5 text-[10px] text-gray-400">
                  {cycleLabels[expense.billingCycle] ??
                    expense.billingCycle}
                </span>
              </td>
              <td className="px-3 py-2.5">
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    expense.status === 'active'
                      ? 'bg-emerald-500'
                      : 'bg-gray-600'
                  }`}
                />
              </td>
              <td className="max-w-[120px] truncate px-3 py-2.5 text-gray-500">
                {expense.tags?.slice(0, 3).join(', ')}
              </td>
              <td className="px-3 py-2.5">
                <div className="flex gap-1.5">
                  <button
                    onClick={() => onEdit(expense)}
                    className="rounded px-1.5 py-0.5 text-[10px] text-gray-500 transition-colors hover:bg-gray-800 hover:text-gray-300"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() =>
                      handleDelete(expense.id, expense.description)
                    }
                    className="rounded px-1.5 py-0.5 text-[10px] text-red-500/60 transition-colors hover:bg-red-950/50 hover:text-red-400"
                  >
                    Del
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
