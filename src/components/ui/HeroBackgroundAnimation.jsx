import { motion } from 'framer-motion';

export function HeroBackgroundAnimation({ variant = 'dark' }) {
  const blobA = variant === 'light' ? 'bg-indigo-300/20' : 'bg-indigo-500/20';
  const blobB = variant === 'light' ? 'bg-violet-300/20' : 'bg-violet-500/18';
  const dot = variant === 'light' ? 'bg-indigo-400/35' : 'bg-white/25';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className={`absolute -left-16 top-16 h-64 w-64 rounded-full blur-3xl ${blobA}`}
        animate={{ x: [0, 24, 0], y: [0, -20, 0], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className={`absolute -right-16 bottom-10 h-72 w-72 rounded-full blur-3xl ${blobB}`}
        animate={{ x: [0, -20, 0], y: [0, 16, 0], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
      />
      {[
        { left: '14%', top: '22%', size: 3, delay: 0 },
        { left: '84%', top: '18%', size: 2.5, delay: 1.3 },
        { left: '72%', top: '68%', size: 2, delay: 2.4 },
        { left: '28%', top: '78%', size: 2.5, delay: 0.8 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${dot}`}
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{ y: [0, -10, 0], opacity: [0.35, 0.85, 0.35] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
        />
      ))}
    </div>
  );
}
