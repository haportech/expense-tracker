import { Alert } from '@/types';

interface Props {
  data: Alert[];
}

export default function Alerts({ data }: Props) {
  if (data.length === 0) {
    return (
      <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-4 text-center text-sm text-gray-600">
        No alerts — everything within budget.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-300">
        Alerts ({data.length})
      </h3>
      {data.map((alert, i) => {
        const isCritical = alert.severity === 'critical';
        const isBudget = alert.type === 'budget_warning';

        return (
          <div
            key={`${alert.type}-${alert.category ?? alert.expenseId}-${i}`}
            className={`rounded-md border px-3 py-2 text-xs ${
              isCritical
                ? 'border-red-900/50 bg-red-950/20 text-red-300'
                : 'border-amber-900/50 bg-amber-950/20 text-amber-300'
            }`}
          >
            <span className="mr-1.5 font-semibold uppercase">
              {isBudget ? 'Budget' : 'Credit'}
            </span>
            {alert.message}
          </div>
        );
      })}
    </div>
  );
}
