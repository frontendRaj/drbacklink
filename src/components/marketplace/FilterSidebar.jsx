const categories = ['All', 'SaaS', 'eCommerce', 'Finance', 'Health', 'Marketing'];
const countries = ['All', 'US', 'UK', 'EU', 'Asia'];
const niches = ['SEO', 'Content', 'Affiliate', 'B2B', 'Local'];

export function FilterSidebar({ filters, setFilters }) {
  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <aside className="hidden w-64 shrink-0 flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft lg:flex">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">Filters</h3>
        <p className="mt-0.5 text-xs text-slate-500">Refine by metrics and niche.</p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Category
        </p>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => update('category', cat)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                filters.category === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <Range label="DR range" value={filters.dr} onChange={(v) => update('dr', v)} />
        <Range
          label="Traffic range (k)"
          value={filters.traffic}
          onChange={(v) => update('traffic', v)}
        />
        <Range
          label="Price range ($)"
          value={filters.price}
          onChange={(v) => update('price', v)}
        />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Country
        </p>
        <select
          value={filters.country}
          onChange={(e) => update('country', e.target.value)}
          className="input text-sm"
        >
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Niche
        </p>
        <div className="flex flex-wrap gap-1.5">
          {niches.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => update('niche', n)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                filters.niche === n
                  ? 'bg-brand text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

function Range({ label, value, onChange }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <p className="font-medium uppercase tracking-wider">{label}</p>
        <span>
          {value[0]} – {value[1]}
        </span>
      </div>
      <div className="space-y-1">
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={value[0]}
          onChange={(e) => onChange([Number(e.target.value), value[1]])}
          className="w-full accent-brand"
        />
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={value[1]}
          onChange={(e) => onChange([value[0], Number(e.target.value)])}
          className="w-full accent-slate-400"
        />
      </div>
    </div>
  );
}
