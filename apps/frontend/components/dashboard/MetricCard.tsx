interface MetricCardProps {
  label: string;
  value: string;
  sublabel?: string;
  trend?: 'up' | 'down' | 'neutral';
  accent?: boolean;
}

export default function MetricCard({
  label,
  value,
  sublabel,
  trend,
  accent,
}: MetricCardProps) {
  const trendColors = {
    up: 'text-red-400',
    down: 'text-emerald-400',
    neutral: 'text-gray-400',
  };

  return (
    <div
      className={`rounded-lg border p-4 ${
        accent
          ? 'border-emerald-500/30 bg-emerald-500/5'
          : 'border-gray-800 bg-gray-900/50'
      }`}
    >
      <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
        {label}
      </p>
      <p
        className={`mt-1 text-2xl font-bold ${
          trend ? trendColors[trend] : 'text-white'
        }`}
      >
        {value}
      </p>
      {sublabel && (
        <p className="mt-0.5 text-xs text-gray-500">{sublabel}</p>
      )}
    </div>
  );
}
