export function MetricBadge({ label, value, tone = 'default' }) {
  const toneClasses =
    tone === 'success'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : tone === 'warning'
        ? 'bg-amber-50 text-amber-700 border-amber-200'
        : 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700">
      <span className="text-slate-500">{label}</span>
      <span
        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold ${toneClasses}`}
      >
        {value}
      </span>
    </div>
  );
}
