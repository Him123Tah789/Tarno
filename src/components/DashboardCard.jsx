export default function DashboardCard({
  title,
  subtitle,
  icon: Icon,
  action,
  className = '',
  children,
  hoverable = false,
}) {
  return (
    <section
      className={`rounded-2xl border border-[#DCE8F5] bg-white p-5 shadow-card transition-all duration-200 dark:border-[#1E3354] dark:bg-[#101D32] ${
        hoverable ? 'hover:-translate-y-0.5 hover:shadow-card-hover' : ''
      } ${className}`}
    >
      {(title || action) && (
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {Icon && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E9F3FC] text-[#173B65] dark:bg-[#173B65]/60 dark:text-[#7AB8F5]">
                <Icon className="h-[18px] w-[18px]" />
              </div>
            )}
            <div className="min-w-0">
              {title && (
                <h2 className="font-display truncate text-base font-semibold text-[#101D32] dark:text-[#E9F3FC]">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
              )}
            </div>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
