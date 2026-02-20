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
  LineChart,
  Layers,
  Award,
  Crown,
  Globe,
  Mail,
  CheckCircle2,
  TrendingUp,
  Clock,
  XIcon,
  Minus,
} from 'lucide-react';

/* ── data ───────────────────────────────────────────────── */

const features = [
  {
    icon: Mail,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
    gradient: 'from-indigo-500 to-indigo-600',
    title: 'White-Glove Outreach',
    desc: 'Our team personally pitches real editors and webmasters — no automated blasts, no templates. Every placement is earned through genuine relationships.',
  },
  {
    icon: Globe,
    color: 'text-teal-500',
    bg: 'bg-teal-500/10',
    gradient: 'from-teal-500 to-teal-600',
    title: 'Premium Publisher Network',
    desc: 'Access DR 50–90+ placements on authoritative sites with real organic traffic. Every publisher is hand-vetted by our editorial team.',
  },
  {
    icon: Target,
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10',
    gradient: 'from-cyan-500 to-cyan-600',
    title: 'Strategic Anchor Mapping',
    desc: 'Custom anchor text distribution engineered to match your keyword targets while maintaining a natural, penalty-proof link profile.',
  },
  {
    icon: FileText,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    gradient: 'from-amber-500 to-amber-600',
    title: 'Editorial Content Creation',
    desc: 'In-house writers craft high-quality, niche-relevant articles that publishers want to feature — not filler content stuffed with links.',
  },
  {
    icon: LineChart,
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
    gradient: 'from-rose-500 to-rose-600',
    title: 'Live Campaign Dashboard',
    desc: 'Track every outreach attempt, placement status, and link metric in real time. Full transparency from pitch to publication.',
  },
  {
    icon: Users,
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    gradient: 'from-violet-500 to-violet-600',
    title: 'Dedicated Platinum Strategist',
    desc: 'A senior link building strategist manages your entire campaign — strategy, publisher selection, content review, and ongoing optimization.',
  },
];

const howItWorks = [
  {
    icon: Search,
    color: 'from-indigo-500 to-indigo-600',
    title: 'Audit & Strategy',
    desc: 'We analyze your backlink profile, study your competitors, and build a custom outreach strategy targeting the highest-impact opportunities.',
  },
  {
    icon: Target,
    color: 'from-teal-500 to-teal-600',
    title: 'Publisher Prospecting',
    desc: 'Our team identifies and vets premium publishers in your niche — real sites with real traffic, editorial standards, and domain authority.',
  },
  {
    icon: Mail,
    color: 'from-cyan-500 to-cyan-600',
    title: 'Outreach & Placement',
    desc: 'Personalized pitches to editors and site owners. We handle negotiations, content creation, and placement — you just approve.',
  },
  {
    icon: LineChart,
    color: 'from-amber-500 to-amber-600',
    title: 'Report & Scale',
    desc: 'Detailed monthly reports with full metrics. We refine targeting, scale what works, and continuously improve your link velocity.',
  },
];

const whyPlatinum = [
  {
    icon: Crown,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
    gradient: 'from-indigo-500 to-indigo-600',
    title: 'Platinum-Tier Publishers',
    desc: 'Access to high-authority sites (DR 50–90+) that aren\'t available through standard link building services.',
  },
  {
    icon: Mail,
    color: 'text-teal-500',
    bg: 'bg-teal-500/10',
    gradient: 'from-teal-500 to-teal-600',
    title: 'Real Outreach, Not Marketplaces',
    desc: 'Every link is earned through genuine editorial outreach — not bought from a marketplace or placed on a PBN.',
  },
  {
    icon: BarChart3,
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10',
    gradient: 'from-cyan-500 to-cyan-600',
    title: 'Verified Traffic & Metrics',
    desc: 'Every publisher is verified for real organic traffic. No inflated DR, no fake metrics, no dead sites.',
  },
  {
    icon: Zap,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    gradient: 'from-amber-500 to-amber-600',
    title: 'Enterprise Scale',
    desc: 'From 10 to 200+ placements per month. Our outreach infrastructure scales with your growth targets.',
  },
  {
    icon: Shield,
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
    gradient: 'from-rose-500 to-rose-600',
    title: '100% Google-Safe',
    desc: 'Manual outreach, editorial placements, real content. Built to pass any audit — whitehat, always.',
  },
  {
    icon: Clock,
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    gradient: 'from-violet-500 to-violet-600',
    title: 'No Lock-In Contracts',
    desc: 'Month-to-month service. No long-term commitments. We earn your business with results, every single month.',
  },
];

const results = [
  { metric: '420%', label: 'Avg. organic traffic increase', desc: 'within 6 months' },
  { metric: '75+', label: 'Avg. publisher DR', desc: 'across placements' },
  { metric: '3,200+', label: 'Campaigns delivered', desc: 'and counting' },
  { metric: '4.9/5', label: 'Client satisfaction', desc: 'average rating' },
];

const faqs = [
  {
    q: 'What makes ABC Platinum different from ABC Plus?',
    a: 'ABC Platinum focuses exclusively on outreach-based link building to premium, high-authority publishers (DR 50–90+). While ABC Plus covers a broad range of managed link building, Platinum is designed for businesses that need top-tier editorial placements on sites with real traffic and authority.',
  },
  {
    q: 'How does the outreach process work?',
    a: 'Our team personally researches and contacts editors, webmasters, and content managers at target publications. We pitch custom content ideas relevant to their audience, negotiate placements, and handle all content creation and publishing coordination.',
  },
  {
    q: 'What kind of sites will my links appear on?',
    a: 'DR 50 to 90+ editorial sites with verified organic traffic. Think industry publications, niche authority blogs, news outlets, and established content platforms. Every site is manually vetted before we pitch.',
  },
  {
    q: 'How many links can I expect per month?',
    a: 'Typical campaigns deliver 10–50+ placements per month depending on your budget and niche. Your Platinum strategist will recommend the optimal volume and pace during your onboarding call.',
  },
  {
    q: 'Do I get to approve publishers before placement?',
    a: 'Absolutely. We provide a curated prospect list for your approval before any outreach begins. You have full visibility and veto power over every publisher and placement.',
  },
  {
    q: 'Is there a minimum contract length?',
    a: 'No. ABC Platinum is month-to-month with no long-term commitments. Most clients stay for 12+ months because the results compound over time, but you\'re never locked in.',
  },
];

const comparisonRows = [
  {
    label: 'Publisher Quality',
    platinum: 'Hand-vetted, DR 50–90+',
    marketplaces: 'Mixed quality, unverified',
    inHouse: 'Depends on team skill',
    freelancers: 'Inconsistent',
  },
  {
    label: 'Outreach Method',
    platinum: 'Personalized editorial outreach',
    marketplaces: 'Self-serve marketplace',
    inHouse: 'Manual cold outreach',
    freelancers: 'Template-based blasts',
  },
  {
    label: 'Content Quality',
    platinum: 'In-house editorial writers',
    marketplaces: 'Varies widely',
    inHouse: 'Depends on budget',
    freelancers: 'Basic article spinning',
  },
  {
    label: 'Transparency',
    platinum: 'Full dashboard + approval flow',
    marketplaces: 'Limited visibility',
    inHouse: 'Full control',
    freelancers: 'Minimal reporting',
  },
  {
    label: 'Scalability',
    platinum: '10 to 200+ links/mo',
    marketplaces: 'Unlimited (low quality)',
    inHouse: 'Limited by headcount',
    freelancers: 'Limited capacity',
  },
  {
    label: 'Account Management',
    platinum: 'Dedicated Platinum strategist',
    marketplaces: 'None',
    inHouse: 'Internal team needed',
    freelancers: 'Freelancer availability',
  },
];

const trustedLogos = [
  'ScaleUp Digital',
  'Horizon Agency',
  'LinkForge SEO',
  'NexusRank',
  'Apex Growth',
  'RankPilot',
  'SERPWave',
  'BrightEdge Co',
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

export function AbcPlatinumPage() {
  return (
    <div>
      {/* ─── Hero ─── */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 px-4 py-20 sm:px-6 lg:py-28">
        {/* Background effects */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 50% at 50% 30%, rgba(16,185,129,0.18), transparent 60%), radial-gradient(ellipse 35% 35% at 75% 60%, rgba(20,184,166,0.12), transparent 50%)',
          }}
        />
        {/* Concentric rings */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-500/[0.05]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-500/[0.07]" />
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
            <Crown size={14} />
            ABC Platinum — Premium Outreach Link Building
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Scale Your Business with{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Outreach Link Building
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400"
          >
            ABC Platinum is our premium done-for-you outreach service. We prospect, pitch,
            and place high-authority backlinks on real editorial sites — so you get the links
            that actually move rankings.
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
              Get Started
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-7 py-3.5 text-base font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            >
              Talk to a Strategist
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
            <span><strong className="text-slate-300">3,200+</strong> campaigns delivered</span>
            <span className="text-slate-700">|</span>
            <span><strong className="text-slate-300">DR 75+</strong> avg. placement</span>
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

      {/* ─── Trusted By ─── */}
      <section className="border-b border-slate-200 bg-slate-50 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-slate-400">
            Trusted by 3,200+ businesses worldwide
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustedLogos.map((name, i) => (
              <motion.span
                key={name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="text-base font-bold tracking-tight text-slate-300 grayscale transition hover:text-slate-400"
              >
                {name}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── What's Included ─── */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:py-24">
        <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-1/4 h-64 w-64 rounded-full bg-teal-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
              What's Included
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to build real authority
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              ABC Platinum isn't just link building — it's a full-service outreach engine
              that earns premium placements your competitors can't get.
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
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${f.gradient} opacity-0 transition-opacity group-hover:opacity-100`} />
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${f.bg}`}>
                  <f.icon size={24} className={f.color} />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
                <div className={`pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${f.gradient} opacity-0 blur-3xl transition-opacity group-hover:opacity-[0.08]`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why ABC Platinum ─── */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:py-24">
        <div className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-teal-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-1/4 h-64 w-64 rounded-full bg-indigo-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
              The Platinum Difference
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Why businesses choose ABC Platinum
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              We're not a link marketplace. ABC Platinum is a premium outreach service built
              on real relationships, editorial quality, and measurable results.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyPlatinum.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition hover:shadow-lg"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.gradient} opacity-0 transition-opacity group-hover:opacity-100`} />
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg}`}>
                  <item.icon size={24} className={item.color} />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.desc}</p>
                <div className={`pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${item.gradient} opacity-0 blur-3xl transition-opacity group-hover:opacity-[0.08]`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How it Works ─── */}
      <section className="relative w-full overflow-hidden bg-slate-900 px-4 py-16 sm:px-6 lg:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="pointer-events-none absolute left-0 top-0 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
              Our Process
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              How ABC Platinum Works
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
              From strategy to live placements — a proven 4-step outreach process.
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

      {/* ─── Comparison Table ─── */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:py-24">
        <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-indigo-100/30 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
              Compare
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              ABC Platinum vs. The Competition
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              See how our premium outreach service stacks up against the alternatives.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 overflow-x-auto"
          >
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200">
                  <th className="pb-4 pr-4 text-sm font-semibold text-slate-900">Feature</th>
                  <th className="pb-4 px-4 text-sm font-semibold text-indigo-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Crown size={14} />
                      ABC Platinum
                    </span>
                  </th>
                  <th className="pb-4 px-4 text-sm font-semibold text-slate-500">Link Marketplaces</th>
                  <th className="pb-4 px-4 text-sm font-semibold text-slate-500">In-House Outreach</th>
                  <th className="pb-4 pl-4 text-sm font-semibold text-slate-500">Freelancers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="transition hover:bg-slate-50">
                    <td className="py-4 pr-4 font-medium text-slate-900">{row.label}</td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 text-indigo-600">
                        <CheckCircle2 size={16} className="shrink-0" />
                        <span className="font-medium">{row.platinum}</span>
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 text-slate-400">
                        <Minus size={16} className="shrink-0" />
                        {row.marketplaces}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 text-slate-400">
                        <Minus size={16} className="shrink-0" />
                        {row.inHouse}
                      </span>
                    </td>
                    <td className="py-4 pl-4">
                      <span className="inline-flex items-center gap-1.5 text-slate-400">
                        <XIcon size={16} className="shrink-0 text-red-300" />
                        {row.freelancers}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ─── Campaign Preview / Dashboard Mockup ─── */}
      <section className="relative overflow-hidden bg-slate-50 px-4 py-16 sm:px-6 lg:py-24">
        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-100/50 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
              Full Transparency
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Track every outreach and placement
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Your Platinum dashboard gives you full visibility — monitor outreach progress,
              approve publishers, and track every link from pitch to publication.
            </p>
          </div>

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
                  app.drbacklink.com/campaigns/abc-platinum
                </div>
              </div>

              {/* Campaign stats row */}
              <div className="grid grid-cols-4 divide-x divide-slate-100 border-b border-slate-100 bg-slate-50/50">
                {[
                  { label: 'Outreach Sent', value: '124', icon: Mail, color: 'text-indigo-500' },
                  { label: 'Avg. DR', value: '72', icon: BarChart3, color: 'text-teal-500' },
                  { label: 'Pending Approval', value: '8', icon: Layers, color: 'text-amber-500' },
                  { label: 'Links Placed', value: '47', icon: Award, color: 'text-cyan-500' },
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
                      { pub: 'Forbes Business', dr: 91, traffic: '58M', anchor: 'link building platform', status: 'Live', color: 'bg-indigo-100 text-indigo-700' },
                      { pub: 'Entrepreneur.com', dr: 85, traffic: '12M', anchor: 'SEO outreach tools', status: 'Live', color: 'bg-indigo-100 text-indigo-700' },
                      { pub: 'Search Engine Land', dr: 78, traffic: '2.4M', anchor: 'backlink strategies', status: 'Pending', color: 'bg-amber-100 text-amber-700' },
                      { pub: 'Inc. Magazine', dr: 88, traffic: '21M', anchor: 'Dr. Backlink', status: 'In Review', color: 'bg-blue-100 text-blue-700' },
                      { pub: 'Ahrefs Blog', dr: 82, traffic: '1.8M', anchor: 'authority building', status: 'Live', color: 'bg-indigo-100 text-indigo-700' },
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
              Trusted by leading agencies & brands
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                quote: 'ABC Platinum delivered placements we couldn\'t get on our own. DR 80+ sites with real traffic — the ROI has been incredible.',
                name: 'David Kim',
                role: 'VP of Growth',
                company: 'ScaleUp Digital',
                gradient: 'from-indigo-500 to-teal-500',
              },
              {
                quote: 'We tried three other outreach services before finding Platinum. The quality of publishers and transparency is leagues ahead.',
                name: 'Lisa Morgan',
                role: 'SEO Director',
                company: 'Horizon Agency',
                gradient: 'from-teal-500 to-cyan-500',
              },
              {
                quote: 'From onboarding to reporting, everything is seamless. Our organic traffic is up 380% in 5 months. Can\'t recommend it enough.',
                name: 'Ryan Torres',
                role: 'Founder',
                company: 'LinkForge SEO',
                gradient: 'from-cyan-500 to-indigo-500',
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
              'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(16,185,129,0.12), transparent 60%)',
          }}
        />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-500/[0.06]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal-500/[0.08]" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to earn premium backlinks?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
            Let our outreach team build a campaign that lands you on the highest-authority
            sites in your niche — driving real rankings, traffic, and revenue.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
            >
              Get Started Today
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-8 py-4 text-base font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            >
              Talk to a Strategist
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
