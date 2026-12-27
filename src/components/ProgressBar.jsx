export function ProgressBar({
  value = 0,
  max = 100,
  color = '#3989D9',
  size = 'md',
  showLabel = false,
  className = '',
}) {
  const safeMax = max > 0 ? max : 100;
  const pct = Math.max(0, Math.min(100, Math.round((value / safeMax) * 100)));

  const heightClass = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3.5' : 'h-2.5';

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
          <span>{pct}%</span>
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-[#E9F3FC] dark:bg-[#1E2F4A] ${heightClass}`}>
        <div
          className={`${heightClass} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export function ProgressRing({
  value = 0,
  size = 86,
  strokeWidth = 8,
  color = '#3989D9',
  trackColor = 'rgba(233, 243, 252, 0.2)',
  labelClassName = 'text-white',
}) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <span className={`font-display absolute text-lg font-bold ${labelClassName}`}>{pct}%</span>
    </div>
  );
}
