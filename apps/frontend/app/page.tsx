'use client';

import { useEffect, useState } from 'react';
import { Analytics } from '@/types';
import { api } from '@/lib/api';
import MetricCard from '@/components/dashboard/MetricCard';
import CategoryBreakdown from '@/components/dashboard/CategoryBreakdown';
import CreditMonitors from '@/components/dashboard/CreditMonitors';
import Alerts from '@/components/dashboard/Alerts';

export default function DashboardPage() {
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.analytics
      .get()
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-sm text-gray-500">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-900/50 bg-red-950/20 p-6 text-center text-sm text-red-400">
        Failed to load dashboard: {error}
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Monthly Burn Rate"
          value={`$${data.monthlyBurnRate.toLocaleString()}`}
          sublabel="Total monthly costs + amortized annual + avg PAYG"
        />
        <MetricCard
          label="Projected Annual Spend"
          value={`$${data.projectedAnnualSpend.toLocaleString()}`}
          sublabel="Monthly burn × 12"
          trend="up"
        />
        <MetricCard
          label="Active Alerts"
          value={String(data.alerts.length)}
          sublabel={
            data.alerts.length > 0
              ? `${data.alerts.filter((a) => a.severity === 'critical').length} critical`
              : 'All clear'
          }
          accent={data.alerts.length > 0}
        />
      </div>

      {/* Alerts */}
      {data.alerts.length > 0 && (
        <div className="space-y-2">
          <Alerts data={data.alerts} />
        </div>
      )}

      {/* Category Breakdown + Credit Monitors */}
      <div className="grid gap-6 lg:grid-cols-2">
        <CategoryBreakdown data={data.categoryBreakdown} />
        <CreditMonitors data={data.creditMonitors} />
      </div>
    </div>
  );
}
