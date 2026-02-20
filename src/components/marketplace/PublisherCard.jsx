import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MetricBadge } from '../ui/Badge';

export function PublisherCard({ publisher }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.15 }}
      className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-950/70 p-4 text-xs shadow-soft-lg"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
              {publisher.category}
            </p>
            <h3 className="mt-1 text-sm font-semibold text-slate-50">
              {publisher.website}
            </h3>
            <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">
              {publisher.description}
            </p>
          </div>
          <span className="rounded-full bg-slate-900/80 px-2 py-1 text-[10px] font-semibold text-slate-200 ring-1 ring-slate-700/80">
            {publisher.country}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <MetricBadge label="DR" value={publisher.dr} tone="success" />
          <MetricBadge label="Traffic" value={publisher.traffic} />
          <MetricBadge label="Price" value={`$${publisher.price}`} />
          <MetricBadge label="TAT" value={publisher.tat} tone="warning" />
        </div>

        <div className="flex flex-wrap gap-1 text-[11px] text-slate-400">
          {publisher.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-900/80 px-2 py-0.5 text-[10px]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-800/70 pt-3 text-[11px]">
        <span className="text-slate-400">
          From{' '}
          <span className="font-semibold text-slate-100">
            ${publisher.price} / placement
          </span>
        </span>
        <Link
          to={`/publishers/${publisher.id}`}
          className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 font-semibold text-slate-100 ring-1 ring-slate-800/80 hover:bg-slate-800"
        >
          View details
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </motion.article>
  );
}

