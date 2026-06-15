import { Expense, Analytics } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';

async function fetchJSON<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error ?? 'API error');
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  expenses: {
    list(params?: {
      category?: string;
      status?: string;
      billingCycle?: string;
    }): Promise<Expense[]> {
      const qs = new URLSearchParams(
        Object.entries(params ?? {}).filter(
          ([_, v]) => v !== undefined
        )
      ).toString();
      return fetchJSON(`${API_BASE}/expenses${qs ? `?${qs}` : ''}`);
    },
    get(id: string): Promise<Expense> {
      return fetchJSON(`${API_BASE}/expenses/${id}`);
    },
    create(data: Partial<Expense>): Promise<Expense> {
      return fetchJSON(`${API_BASE}/expenses`, {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
    update(id: string, data: Partial<Expense>): Promise<Expense> {
      return fetchJSON(`${API_BASE}/expenses/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
    },
    delete(id: string): Promise<void> {
      return fetchJSON(`${API_BASE}/expenses/${id}`, {
        method: 'DELETE',
      });
    },
  },
  analytics: {
    get(): Promise<Analytics> {
      return fetchJSON(`${API_BASE}/analytics`);
    },
  },
};
