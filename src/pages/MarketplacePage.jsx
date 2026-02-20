import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FilterSidebar } from '../components/marketplace/FilterSidebar';

const MOCK_PUBLISHERS = [
  {
    id: 'saas-weekly',
    website: 'saasweekly.io',
    category: 'SaaS',
    description:
      'Long-form SaaS growth and product stories with strong newsletter traffic.',
    dr: 68,
    traffic: '120k',
    price: 320,
    tat: '7–10d',
    country: 'US',
    tags: ['SaaS', 'B2B', 'Growth', 'Product'],
  },
  {
    id: 'revive-seo',
    website: 'reviveseo.com',
    category: 'Marketing',
    description:
      'SEO and content marketing deep dives, case studies, and frameworks.',
    dr: 62,
    traffic: '65k',
    price: 240,
    tat: '5–8d',
    country: 'UK',
    tags: ['SEO', 'Content', 'Agency'],
  },
  {
    id: 'tech-pulse',
    website: 'techpulse.io',
    category: 'Technology',
    description:
      'Tech industry analysis and product reviews with strong organic reach.',
    dr: 55,
    traffic: '89k',
    price: 280,
    tat: '10–14d',
    country: 'US',
    tags: ['Tech', 'B2B', 'Reviews'],
  },
];

export function MarketplacePage() {
  const [filters, setFilters] = useState({
    category: 'All',
    dr: [30, 90],
    traffic: [0, 100],
    price: [50, 600],
    country: 'All',
    niche: '',
    sort: 'recommended',
  });

  return (
    <div className="mx-auto max-w-6xl flex gap-6 px-4 lg:px-8">
      <FilterSidebar filters={filters} setFilters={setFilters} />

      <section className="flex-1 space-y-4">
        <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">
            Browse publishers
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Vetted sites with real traffic, transparent DR, and editorial quality.
            Filter by niche, metrics, and price.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <label className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-1.5">
              <span className="text-slate-500">Sort by</span>
              <select
                value={filters.sort}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, sort: e.target.value }))
                }
                className="bg-transparent font-medium text-slate-800 focus:outline-none"
              >
                <option value="recommended">Recommended</option>
                <option value="dr-desc">DR high → low</option>
                <option value="price-asc">Price low → high</option>
                <option value="traffic-desc">Traffic high → low</option>
              </select>
            </label>
            <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs text-slate-500">
              {MOCK_PUBLISHERS.length} publishers
            </span>
          </div>
        </header>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3">Website</th>
                  <th className="px-4 py-3 text-center">DR</th>
                  <th className="px-4 py-3 text-center">Traffic</th>
                  <th className="px-4 py-3 text-center">Price</th>
                  <th className="px-4 py-3 text-center">TAT</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_PUBLISHERS.map((p) => (
                  <motion.tr
                    key={p.id}
                    whileHover={{ backgroundColor: 'rgba(248,250,252,0.8)' }}
                    className="transition-colors"
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-900">{p.website}</p>
                      <p className="text-xs text-slate-500">{p.category}</p>
                    </td>
                    <td className="px-4 py-3 text-center font-medium text-slate-900">
                      {p.dr}
                    </td>
                    <td className="px-4 py-3 text-center text-slate-700">{p.traffic}</td>
                    <td className="px-4 py-3 text-center font-medium text-slate-900">
                      ${p.price}
                    </td>
                    <td className="px-4 py-3 text-center text-slate-700">{p.tat}</td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        to={`/publishers/${p.id}`}
                        className="inline-flex rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-dark"
                      >
                        View details
                      </Link>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs text-slate-500">
            <span>
              Showing 1–{MOCK_PUBLISHERS.length} of {MOCK_PUBLISHERS.length} publishers
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
