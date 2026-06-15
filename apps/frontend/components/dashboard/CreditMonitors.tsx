import { CreditMonitor } from '@/types';

interface Props {
  data: CreditMonitor[];
}

export default function CreditMonitors({ data }: Props) {
  if (data.length === 0) {
    return null;
  }

  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-4">
      <h3 className="mb-3 text-sm font-semibold text-gray-300">
        Pay-As-You-Go Credit Monitors
      </h3>
      <div className="space-y-3">
        {data.map((monitor) => {
          const usageColor =
            monitor.usagePercent >= 90
              ? 'text-red-400'
              : monitor.usagePercent >= 75
                ? 'text-amber-400'
                : 'text-emerald-400';

          return (
            <div
              key={monitor.id}
              className={`rounded-md border p-3 ${
                monitor.isWarning
                  ? 'border-red-900/50 bg-red-950/20'
                  : 'border-gray-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-200">
                  {monitor.description}
                </p>
                <span className={`text-sm font-bold ${usageColor}`}>
                  {monitor.usagePercent.toFixed(0)}%
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-800">
                <div
                  className={`h-full rounded-full transition-all ${
                    monitor.usagePercent >= 90
                      ? 'bg-red-500'
                      : monitor.usagePercent >= 75
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min(monitor.usagePercent, 100)}%` }}
                />
              </div>
              <div className="mt-1 flex justify-between text-[10px] text-gray-600">
                <span>
                  {monitor.creditsUsed.toFixed(0)} /{' '}
                  {monitor.totalCreditsPurchased.toFixed(0)} credits used
                </span>
                <span>
                  {monitor.creditsRemaining.toFixed(0)} remaining
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
