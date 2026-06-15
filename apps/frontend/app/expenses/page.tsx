'use client';

import { useEffect, useState } from 'react';
import { Expense } from '@/types';
import { api } from '@/lib/api';
import ExpenseForm from '@/components/expenses/ExpenseForm';
import ExpenseTable from '@/components/expenses/ExpenseTable';

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editExpense, setEditExpense] = useState<Expense | null>(null);
  const [filters, setFilters] = useState({
    category: '',
    status: '',
    billingCycle: '',
  });

  const loadExpenses = () => {
    const params: Record<string, string | undefined> = {};
    if (filters.category) params.category = filters.category;
    if (filters.status) params.status = filters.status;
    if (filters.billingCycle) params.billingCycle = filters.billingCycle;

    api.expenses
      .list(params)
      .then(setExpenses)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadExpenses();
  }, [filters]);

  const handleCreated = () => {
    setShowForm(false);
    setEditExpense(null);
    loadExpenses();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-white">Expenses</h1>
        <button
          onClick={() => {
            setEditExpense(null);
            setShowForm(!showForm);
          }}
          className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-emerald-500"
        >
          {showForm ? 'Cancel' : '+ New Expense'}
        </button>
      </div>

      {showForm && (
        <ExpenseForm
          onCreated={handleCreated}
          edit={editExpense ?? undefined}
          onCancel={() => {
            setShowForm(false);
            setEditExpense(null);
          }}
        />
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <select
          value={filters.category}
          onChange={(e) =>
            setFilters({ ...filters, category: e.target.value })
          }
          className="rounded-md border border-gray-700 bg-gray-800 px-2 py-1 text-xs text-gray-400 focus:border-emerald-500 focus:outline-none"
        >
          <option value="">All Categories</option>
          {[
            'Cloud Hosting',
            'AI APIs',
            'SaaS Subscriptions',
            'Domains',
            'Development Tools',
          ].map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={filters.billingCycle}
          onChange={(e) =>
            setFilters({ ...filters, billingCycle: e.target.value })
          }
          className="rounded-md border border-gray-700 bg-gray-800 px-2 py-1 text-xs text-gray-400 focus:border-emerald-500 focus:outline-none"
        >
          <option value="">All Cycles</option>
          <option value="monthly_recurring">Monthly</option>
          <option value="annual_recurring">Annual</option>
          <option value="pay_as_you_go">PAYG</option>
        </select>
        <select
          value={filters.status}
          onChange={(e) =>
            setFilters({ ...filters, status: e.target.value })
          }
          className="rounded-md border border-gray-700 bg-gray-800 px-2 py-1 text-xs text-gray-400 focus:border-emerald-500 focus:outline-none"
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
        </select>
      </div>

      {loading ? (
        <div className="py-10 text-center text-sm text-gray-600">
          Loading expenses...
        </div>
      ) : (
        <ExpenseTable
          expenses={expenses}
          onEdit={(expense) => {
            setEditExpense(expense);
            setShowForm(true);
          }}
          onDeleted={loadExpenses}
        />
      )}
    </div>
  );
}
