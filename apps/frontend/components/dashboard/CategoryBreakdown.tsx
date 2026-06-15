import { CategoryBreakdown as CategoryBreakdownType } from '@/types';

interface Props {
  data: CategoryBreakdownType[];
}

const categoryColors: Record<string, string> = {
  'Cloud Hosting': 'bg-sky-500',
  'AI APIs': 'bg-purple-500',
  'SaaS Subscriptions': 'bg-amber-500',
  'Domains': 'bg-emerald-500',
  'Development Tools': 'bg-rose-500',
};

export default function CategoryBreakdown({ data }: Props) {
  const maxSpend = Math.max(...data.map((d) => d.monthlySpend), 1);
  const totalMonthlySpend = data.reduce((s, d) => s + d.monthlySpend, 0);

  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-4">
      <h3 className="mb-3 text-sm font-semibold text-gray-300">
        Category Breakdown
      </h3>
      <div className="space-y-2.5">
        {data.map((item) => {
          const barWidth = maxSpend > 0
            ? (item.monthlySpend / maxSpend) * 100
            : 0;
          const isOverBudget =
            item.budget && item.usagePercent >= 80;

          return (
            <div key={item.category}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-gray-400">
                  <span
                    className={`inline-block h-2 w-2 rounded-full ${
                      categoryColors[item.category] ?? 'bg-gray-600'
                    }`}
                  />
                  {item.category}
                </span>
                <span className="text-gray-300">
                  ${item.monthlySpend.toFixed(0)}
                  {item.budget && (
                    <span className="ml-1 text-gray-600">
                      / ${item.budget.toFixed(0)}
                    </span>
                  )}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-gray-800">
                <div
                  className={`h-full rounded-full transition-all ${
                    isOverBudget
                      ? 'bg-red-500'
                      : categoryColors[item.category] ?? 'bg-gray-600'
                  }`}
                  style={{ width: `${Math.max(barWidth, 2)}%` }}
                />
              </div>
              {isOverBudget && (
                <p className="mt-0.5 text-[10px] text-red-400">
                  {item.usagePercent.toFixed(0)}% of budget used
                </p>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-3 border-t border-gray-800 pt-2 text-xs text-gray-600">
        Total tracked monthly: ${totalMonthlySpend.toFixed(2)}
      </p>
    </div>
  );
}
