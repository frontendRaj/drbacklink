const base =
  'inline-flex items-center justify-center rounded-full text-xs font-semibold tracking-tight transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:opacity-60 disabled:cursor-not-allowed';

const variants = {
  primary:
    'bg-brand text-white shadow-soft hover:bg-brand-dark',
  outline:
    'border border-slate-300 bg-transparent text-slate-700 hover:border-slate-400 hover:bg-slate-50',
  ghost:
    'border border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  subtle:
    'bg-slate-100 text-slate-800 border border-slate-200 hover:border-slate-300 hover:bg-slate-200',
};

const sizes = {
  sm: 'px-3 py-1.5',
  md: 'px-4 py-2',
  lg: 'px-4.5 py-2.5 text-sm',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const cls = [base, variants[variant], sizes[size], className].filter(Boolean).join(' ');
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}

