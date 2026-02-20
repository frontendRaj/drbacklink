import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Link2,
  BarChart3,
  Shield,
  Users,
  Star,
  Zap,
  ChevronDown,
  Target,
  Search,
  FileText,
  Settings,
  LineChart,
  Layers,
  MessageSquare,
  Award,
} from 'lucide-react';

/* ── data ───────────────────────────────────────────────── */

const features = [
  {
    icon: Search,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
    gradient: 'from-indigo-500 to-indigo-600',
    title: 'Competitor Link Analysis',
    desc: 'We reverse-engineer your top competitors\' backlink profiles to identify high-value link opportunities they\'re using to rank.',
  },
  {
    icon: Target,
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    gradient: 'from-violet-500 to-violet-600',
    title: 'Anchor Text Roadmap',
    desc: 'Custom anchor text strategy mapped to your target keywords, ensuring a natural and penalty-safe link profile.',
  },
  {
    icon: Link2,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
    gradient: 'from-indigo-500 to-indigo-600',
    title: 'Hand-Selected Placements',
    desc: 'Every link is placed on a manually vetted, real editorial site — no PBNs, no link farms, no automation.',
  },
  {
    icon: BarChart3,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    gradient: 'from-amber-500 to-amber-600',
    title: 'Monthly Reporting',
    desc: 'Transparent month-by-month reports showing every link placed, domain metrics, anchor text, and campaign progress.',
  },
  {
    icon: Users,
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
    gradient: 'from-rose-500 to-rose-600',
    title: 'Dedicated Account Manager',
    desc: 'A personal strategist who manages your entire campaign end-to-end — from planning to placement to reporting.',
  },
  {
    icon: Settings,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    gradient: 'from-blue-500 to-blue-600',
    title: 'Fully Customizable',
    desc: 'You set the DR range, niche, budget, and pace. We build the campaign around your exact SEO goals.',
  },
];

const howItWorks = [
  {
    icon: Search,
    color: 'from-indigo-500 to-indigo-600',
    title: 'Discovery & Strategy',
    desc: 'We audit your backlink profile, analyze competitors, and map out a custom link building strategy aligned to your goals.',
  },
  {
    icon: Target,
    color: 'from-violet-500 to-violet-600',
    title: 'Publisher Matching',
    desc: 'Our team hand-selects publishers from our vetted marketplace that match your niche, DR requirements, and budget.',
  },
  {
    icon: FileText,
    color: 'from-indigo-500 to-indigo-600',
    title: 'Content & Outreach',
    desc: 'We create SEO-optimized content and coordinate directly with publishers to secure your placements.',
  },
  {
    icon: LineChart,
    color: 'from-amber-500 to-amber-600',
    title: 'Report & Optimize',
    desc: 'Monthly reporting with full metrics. We continuously refine anchor text, target pages, and publisher mix for maximum ROI.',
  },
];

const whyDifferent = [
  {
    icon: Target,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
    gradient: 'from-indigo-500 to-indigo-600',
    title: 'Strategy-First Approach',
    desc: 'We don\'t just build links — we engineer link profiles that move rankings.',
  },
  {
    icon: Search,
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    gradient: 'from-violet-500 to-violet-600',
    title: 'Competitor Intelligence',
    desc: 'Every campaign starts with deep competitor analysis to find the gaps that matter.',
  },
  {
    icon: BarChart3,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
    gradient: 'from-indigo-500 to-indigo-600',
    title: 'Metrics You Can Trust',
    desc: 'Every publisher verified with real traffic. No inflated numbers, no fake metrics.',
  },
  {
    icon: Zap,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    gradient: 'from-amber-500 to-amber-600',
    title: 'Speed & Scale',
    desc: 'From 5 to 500 links per month. Our infrastructure scales with your growth.',
  },
  {
    icon: Shield,
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
    gradient: 'from-rose-500 to-rose-600',
    title: '100% Whitehat',
    desc: 'Real outreach, real publishers, real editorial placements. Google-safe, always.',
  },
  {
    icon: MessageSquare,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    gradient: 'from-blue-500 to-blue-600',
    title: 'True Partnership',
    desc: 'Month-to-month. No contracts. We earn your business every single month.',
  },
];

const results = [
  { metric: '340%', label: 'Avg. organic traffic increase', desc: 'within 6 months' },
  { metric: '50K+', label: 'Links placed', desc: 'across all campaigns' },
  { metric: '2,500+', label: 'Agencies served', desc: 'and growing' },
  { metric: '4.9/5', label: 'Client satisfaction', desc: 'average rating' },
];

const faqs = [
  {
    q: 'What makes ABC Plus different from regular link building?',
    a: 'ABC Plus is a fully managed, strategy-led service. Unlike one-off link purchases, we build a comprehensive campaign with competitor analysis, anchor text mapping, publisher selection, and ongoing optimization — all managed by a dedicated strategist.',
  },
  {
    q: 'How many links will I get per month?',
    a: 'That depends on your budget and goals. Most clients start with 10–20 links per month and scale from there. We\'ll recommend a volume and pace during your strategy call based on your competitive landscape.',
  },
  {
    q: 'Do I get to approve the sites before placement?',
    a: 'Absolutely. We provide a curated list of publishers for your approval before any content is created or placed. You always have full visibility and control.',
  },
  {
    q: 'Is there a minimum commitment?',
    a: 'No long-term contracts. ABC Plus is month-to-month. We believe in earning your business every month through results and transparency.',
  },
  {
    q: 'What DR range do you typically place on?',
    a: 'We place across the full spectrum — DR 20 to DR 80+. Your strategist will recommend the optimal mix based on your competition, budget, and keyword targets.',
  },
  {
    q: 'How soon will I see results?',
    a: 'Most clients see measurable ranking improvements within 60–90 days. Link building is a compounding strategy — the longer you invest, the stronger the results.',
  },
];

/* ── components ─────────────────────────────────────────── */

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-base font-semibold text-slate-900">{q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="pb-5"
        >
          <p className="text-sm leading-relaxed text-slate-600">{a}</p>
        </motion.div>
      )}
    </div>
  );
}

/* ── page ───────────────────────────────────────────────── */

export function AbcPlusPage() {
  return (
    <div>
      {/* ─── Hero ─── */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 px-4 py-20 sm:px-6 lg:py-28">
        {/* Background effects */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 50% at 50% 30%, rgba(99,102,241,0.18), transparent 60%), radial-gradient(ellipse 35% 35% at 75% 60%, rgba(139,92,246,0.12), transparent 50%)',
          }}
        />
        {/* Concentric rings */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-500/[0.05]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-500/[0.07]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-400/[0.06]" />
        {/* Floating particles */}
        {[
          { left: '10%', top: '25%', size: 3, delay: '0s' },
          { left: '85%', top: '20%', size: 2, delay: '1s' },
          { left: '70%', top: '70%', size: 2.5, delay: '2s' },
          { left: '20%', top: '75%', size: 2, delay: '0.5s' },
          { left: '50%', top: '15%', size: 2, delay: '1.5s' },
          { left: '90%', top: '50%', size: 1.5, delay: '3s' },
        ].map((p, i) => (
          <motion.div
            key={i}
            className="pointer-events-none absolute rounded-full bg-white/[0.15]"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [-8, 8, -8], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, delay: parseFloat(p.delay) }}
          />
        ))}
        {/* Grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300"
          >
            <Link2 size={14} />
            ABC Plus — Custom Link Building
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Link Building,{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              Fully Managed
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400"
          >
            ABC Plus is our done-for-you link building service. We handle strategy, outreach,
            content, and placement — so you can focus on growing your business while we build
            the authority that drives rankings.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
            >
              Book a Strategy Call
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-7 py-3.5 text-base font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            >
              View Pricing
            </Link>
          </motion.div>
          {/* Trust stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500"
          >
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 text-slate-400">4.9/5 rating</span>
            </div>
            <span className="text-slate-700">|</span>
            <span><strong className="text-slate-300">2,500+</strong> agencies trust us</span>
            <span className="text-slate-700">|</span>
            <span><strong className="text-slate-300">50K+</strong> links placed</span>
          </motion.div>
        </div>
      </section>

      {/* ─── Results / Stats strip ─── */}
      <section className="relative border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-slate-200 lg:grid-cols-4">
          {results.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="px-6 py-8 text-center"
            >
              <p className="text-3xl font-extrabold text-indigo-600 lg:text-4xl">{r.metric}</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{r.label}</p>
              <p className="text-xs text-slate-500">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── What's included ─── */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:py-24">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-1/4 h-64 w-64 rounded-full bg-violet-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
              What's Included
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to scale authority
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              ABC Plus isn't just link building — it's a complete authority growth engine
              managed by our team of SEO experts.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition hover:shadow-lg"
              >
                {/* Top accent bar */}
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${f.gradient} opacity-0 transition-opacity group-hover:opacity-100`} />
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${f.bg}`}>
                  <f.icon size={24} className={f.color} />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
                {/* Hover glow */}
                <div className={`pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${f.gradient} opacity-0 blur-3xl transition-opacity group-hover:opacity-[0.08]`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why ABC Plus is Different ─── */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:py-24">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-violet-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-1/4 h-64 w-64 rounded-full bg-indigo-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
              The ABC Plus Difference
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Why agencies choose ABC Plus
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              We're not another link vendor. ABC Plus is a true SEO partnership built on
              strategy, transparency, and results.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyDifferent.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition hover:shadow-lg"
              >
                {/* Top accent bar */}
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.gradient} opacity-0 transition-opacity group-hover:opacity-100`} />
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg}`}>
                  <item.icon size={24} className={item.color} />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.desc}</p>
                {/* Hover glow */}
                <div className={`pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${item.gradient} opacity-0 blur-3xl transition-opacity group-hover:opacity-[0.08]`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How it Works ─── */}
      <section className="relative w-full overflow-hidden bg-slate-900 px-4 py-16 sm:px-6 lg:py-24">
        {/* Grid background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Corner glows */}
        <div className="pointer-events-none absolute left-0 top-0 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
              Our Process
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              How ABC Plus Works
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
              From strategy to live links — a proven 4-step process.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {howItWorks.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center"
              >
                {/* Connector line */}
                {i < 3 && (
                  <div className="pointer-events-none absolute left-[calc(50%+32px)] top-8 hidden h-px w-[calc(100%-64px)] bg-gradient-to-r from-slate-700 to-slate-800 md:block" />
                )}
                <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} shadow-lg`}>
                  <step.icon size={28} className="text-white" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                  Step 0{i + 1}
                </p>
                <h3 className="mt-2 text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Campaign Preview / App Mockup ─── */}
      <section className="relative overflow-hidden bg-slate-50 px-4 py-16 sm:px-6 lg:py-24">
        {/* Decorative */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-100/50 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
              Full Transparency
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              See every link before it goes live
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Your campaign dashboard gives you full control — approve publishers, track
              placements, and monitor progress in real time.
            </p>
          </div>

          {/* Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mt-12 max-w-4xl"
          >
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-indigo-400" />
                </div>
                <div className="ml-4 flex-1 rounded-lg bg-white px-4 py-1.5 text-xs text-slate-400">
                  app.drbacklink.com/campaigns/abc-plus
                </div>
              </div>

              {/* Campaign stats row */}
              <div className="grid grid-cols-4 divide-x divide-slate-100 border-b border-slate-100 bg-slate-50/50">
                {[
                  { label: 'Links This Month', value: '18', icon: Link2, color: 'text-indigo-500' },
                  { label: 'Avg. DR', value: '52', icon: BarChart3, color: 'text-violet-500' },
                  { label: 'Pending Approval', value: '6', icon: Layers, color: 'text-amber-500' },
                  { label: 'Total Placed', value: '147', icon: Award, color: 'text-indigo-500' },
                ].map((s) => (
                  <div key={s.label} className="px-4 py-4 text-center">
                    <s.icon size={16} className={`mx-auto ${s.color}`} />
                    <p className="mt-1 text-lg font-bold text-slate-900">{s.value}</p>
                    <p className="text-xs text-slate-500">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-medium uppercase tracking-wider text-slate-500">
                      <th className="px-4 py-3">Publisher</th>
                      <th className="px-4 py-3">DR</th>
                      <th className="px-4 py-3">Traffic</th>
                      <th className="px-4 py-3">Anchor</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { pub: 'TechCrunch Blog', dr: 78, traffic: '1.2M', anchor: 'link building software', status: 'Live', color: 'bg-indigo-100 text-indigo-700' },
                      { pub: 'MarketingProfs', dr: 65, traffic: '450K', anchor: 'SEO tools for agencies', status: 'Live', color: 'bg-indigo-100 text-indigo-700' },
                      { pub: 'SearchEngineJournal', dr: 71, traffic: '890K', anchor: 'backlink strategies', status: 'Pending', color: 'bg-amber-100 text-amber-700' },
                      { pub: 'HubSpot Blog', dr: 82, traffic: '2.1M', anchor: 'Dr. Backlink', status: 'In Review', color: 'bg-blue-100 text-blue-700' },
                      { pub: 'Moz Community', dr: 69, traffic: '560K', anchor: 'authority building', status: 'Live', color: 'bg-indigo-100 text-indigo-700' },
                    ].map((row) => (
                      <tr key={row.pub} className="transition hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium text-slate-900">{row.pub}</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-600">
                            DR {row.dr}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{row.traffic}</td>
                        <td className="px-4 py-3 text-slate-600">{row.anchor}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${row.color}`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:py-24">
        {/* Decorative quote marks */}
        <div className="pointer-events-none absolute left-[5%] top-[15%] text-[180px] font-serif leading-none text-slate-100/60">
          &ldquo;
        </div>
        <div className="pointer-events-none absolute bottom-[10%] right-[5%] text-[180px] font-serif leading-none text-slate-100/60">
          &rdquo;
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
              Client Results
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Trusted by agencies worldwide
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                quote: 'ABC Plus completely transformed our approach to link building. The strategy and reporting are best in class.',
                name: 'Sarah Chen',
                role: 'SEO Director',
                company: 'Apex Digital',
                gradient: 'from-indigo-500 to-violet-500',
              },
              {
                quote: 'We went from 0 to page 1 for our most competitive keywords in under 6 months. The ROI speaks for itself.',
                name: 'James Park',
                role: 'Founder',
                company: 'RankUp Agency',
                gradient: 'from-violet-500 to-purple-500',
              },
              {
                quote: 'The transparency is what keeps us coming back. We see every publisher, approve every link — zero surprises.',
                name: 'Matt Reynolds',
                role: 'Head of SEO',
                company: 'GrowthLab',
                gradient: 'from-indigo-500 to-teal-500',
              },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft"
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${t.gradient} text-xs font-bold text-white`}>
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}, {t.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="relative w-full overflow-hidden bg-slate-50 px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[300px,1fr] lg:items-stretch">
            <div className="hidden h-full items-center justify-center rounded-2xl lg:flex">
              <img
                src="/vector.svg"
                alt=""
                aria-hidden="true"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft lg:p-8">
              {faqs.map((faq) => (
                <FaqItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ─── */}
      <section className="relative w-full overflow-hidden bg-slate-950 px-4 py-16 sm:px-6 lg:py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(99,102,241,0.12), transparent 60%)',
          }}
        />
        {/* Rings */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-500/[0.06]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-500/[0.08]" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to build real authority?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
            Let our team build a custom link building campaign that drives rankings,
            traffic, and revenue — month after month.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
            >
              Book a Strategy Call
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-8 py-4 text-base font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            >
              See Pricing Plans
            </Link>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            No contracts. No commitments. Start with a free strategy consultation.
          </p>
        </div>
      </section>
    </div>
  );
}
