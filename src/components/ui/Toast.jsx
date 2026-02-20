import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';

export function Toast({ open, onClose, message, tone = 'success' }) {
  useEffect(() => {
    if (!open) return;
    const id = setTimeout(onClose, 2800);
    return () => clearTimeout(id);
  }, [open, onClose]);

  const Icon = tone === 'error' ? XCircle : CheckCircle2;
  const bg =
    tone === 'error'
      ? 'bg-rose-50 border-rose-200 text-rose-800'
      : 'bg-emerald-50 border-emerald-200 text-emerald-800';

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-end justify-end px-4 pb-4 sm:items-start sm:justify-end sm:pt-24">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto flex max-w-xs items-start gap-2 rounded-xl border px-4 py-3 text-sm shadow-soft-lg ${bg}`}
          >
            <Icon size={18} className="mt-0.5 shrink-0" />
            <p className="leading-snug">{message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
