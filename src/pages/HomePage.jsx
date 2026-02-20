import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Link2,
  FileText,
  Search,
  Globe,
  BarChart3,
  TrendingUp,
  Shield,
  Star,
  Users,
  Zap,
  Target,
  Handshake,
  ClipboardCheck,
  Rocket,
} from 'lucide-react';
import { TestimonialsSlider } from '../components/home/TestimonialsSlider';

const services = [
  {
    icon: Link2,
    title: 'ABC Plus',
    description: 'Fully custom link building campaigns delivered by our experts.',
    href: '/abc-plus',
    label: 'Learn more',
    pastel: 'pastel-blue',
    iconBg: 'bg-pastel-blue',
    iconColor: 'text-blue-600',
  },
  {
    icon: FileText,
    title: 'Guest Post Services',
    description: 'Get access to real websites with powerful metrics in your niche.',
    href: '/guest-posts',
    label: 'Learn more',
    pastel: 'pastel-violet',
    iconBg: 'bg-pastel-violet',
    iconColor: 'text-violet-600',
  },
];


export function HomePage() {
  return (
    <div>
      {/* Hero - Authority Builders inspired: bold headline, stats, social proof */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 px-4 pb-16 pt-20 sm:px-6 lg:pb-24 lg:pt-28">
        {/* Yeldra-style background: layered glowing orbs + concentric rings */}

        {/* Central luminescent glow */}
        <motion.div
          animate={{ opacity: [0.4, 0.6, 0.4], scale: [1, 1.05, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: '120%',
            height: '120%',
            background:
              'radial-gradient(ellipse 50% 50% at 50% 40%, rgba(99,102,241,0.18), transparent 60%), radial-gradient(ellipse 35% 35% at 50% 40%, rgba(139,92,246,0.12), transparent 50%)',
          }}
        />

        {/* Secondary warm glow - offset right */}
        <motion.div
          animate={{ opacity: [0.2, 0.35, 0.2], x: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="pointer-events-none absolute right-[-10%] top-[-20%] h-[600px] w-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 60%)',
          }}
        />

        {/* Concentric ring - outer */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className="h-[700px] w-[700px] rounded-full border border-indigo-500/[0.07]"
            style={{ boxShadow: '0 0 80px 2px rgba(99,102,241,0.03)' }}
          />
        </motion.div>

        {/* Concentric ring - middle */}
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2"
        >
          <div className="h-[500px] w-[500px] rounded-full border border-violet-500/[0.08]" />
        </motion.div>

        {/* Concentric ring - inner */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2"
        >
          <div className="h-[300px] w-[300px] rounded-full border border-indigo-400/[0.1]" />
        </motion.div>

        {/* Soft glow orb - top left */}
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-[5%] top-[10%] h-80 w-80 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)' }}
        />

        {/* Soft glow orb - bottom right */}
        <motion.div
          animate={{ y: [0, 15, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          className="pointer-events-none absolute bottom-[5%] right-[5%] h-72 w-72 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)' }}
        />

        {/* Floating light particles */}
        {[
          { left: '12%', top: '20%', size: 3, delay: 0, dur: 6 },
          { left: '85%', top: '15%', size: 2, delay: 1, dur: 7 },
          { left: '75%', top: '70%', size: 2.5, delay: 2, dur: 5 },
          { left: '20%', top: '75%', size: 2, delay: 3, dur: 8 },
          { left: '50%', top: '10%', size: 1.5, delay: 0.5, dur: 6 },
          { left: '35%', top: '85%', size: 2, delay: 1.5, dur: 7 },
          { left: '90%', top: '45%', size: 1.5, delay: 2.5, dur: 5 },
          { left: '8%', top: '55%', size: 2, delay: 4, dur: 9 },
        ].map((p, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -12, 0], opacity: [0.15, 0.5, 0.15] }}
            transition={{ duration: p.dur, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
            className="pointer-events-none absolute rounded-full bg-white"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          />
        ))}

        {/* Subtle noise texture */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%270 0 256 256%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27noise%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%274%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23noise)%27/%3E%3C/svg%3E")' }} />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left: copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
                  <Zap size={14} className="text-indigo-400" />
                  Top-Rated Link Building Service
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                Scale Your Rankings with{' '}
                <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                  Authority Link Building
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-5 max-w-xl text-lg leading-relaxed text-slate-400"
              >
                Boost your rankings with high-quality backlinks from vetted, real publishers.
                Get found in Google and AI-powered search — with placements your clients will
                be proud of.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link
                  to="/marketplace"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
                >
                  Browse Marketplace
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-7 py-3.5 text-base font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
                >
                  Get a Free Quote
                </Link>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-800 pt-6"
              >
                <div className="flex items-center gap-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1.5 text-sm font-medium text-slate-400">4.9/5 rating</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Users size={16} className="text-indigo-400" />
                  <span><strong className="text-white">2,500+</strong> agencies trust us</span>
                </div>
              </motion.div>
            </div>

            {/* Right: stats cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: '150K+', label: 'Links Built', icon: Link2, color: 'from-indigo-500/20 to-indigo-500/5', iconColor: 'text-indigo-400', borderColor: 'border-indigo-500/20' },
                { value: '10K+', label: 'Vetted Publishers', icon: Globe, color: 'from-violet-500/20 to-violet-500/5', iconColor: 'text-violet-400', borderColor: 'border-violet-500/20' },
                { value: '95%', label: 'Client Retention', icon: TrendingUp, color: 'from-indigo-500/20 to-indigo-500/5', iconColor: 'text-indigo-400', borderColor: 'border-indigo-500/20' },
                { value: '8+ Yrs', label: 'Industry Experience', icon: Shield, color: 'from-amber-500/20 to-amber-500/5', iconColor: 'text-amber-400', borderColor: 'border-amber-500/20' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className={`rounded-2xl border ${stat.borderColor} bg-gradient-to-br ${stat.color} p-5 backdrop-blur-sm`}
                >
                  <stat.icon size={24} className={stat.iconColor} />
                  <p className="mt-3 text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* About / Who We Are - light bg with subtle gradient */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-50 via-white to-indigo-50/30 px-4 py-16 sm:px-6 lg:py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 40% at 70% 0%, rgba(99,102,241,0.06), transparent 60%), radial-gradient(ellipse 50% 40% at 20% 100%, rgba(139,92,246,0.05), transparent 50%)',
          }}
        />
        {/* Decorative circles */}
        <div className="pointer-events-none absolute -right-16 top-20 h-64 w-64 rounded-full border border-indigo-100 opacity-40" />
        <div className="pointer-events-none absolute -right-8 top-28 h-48 w-48 rounded-full border border-indigo-100/60 opacity-30" />
        <div className="pointer-events-none absolute -left-12 bottom-16 h-52 w-52 rounded-full border border-violet-100 opacity-30" />
        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Section header */}
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
              About Dr. Backlink
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Built by SEOs, for SEOs
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
              We started Dr. Backlink because we were tired of shady link vendors, inflated
              metrics, and zero transparency. Today, we're the link building partner that
              agencies and brands actually trust.
            </p>
          </div>

          {/* Company story + stats - 2 column */}
          <div className="mt-16 grid items-start gap-12 lg:grid-cols-2">
            {/* Left: story */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Our Story</h3>
              <p className="mt-4 leading-relaxed text-slate-600">
                For nearly a decade, our team has built direct relationships with thousands
                of publishers across every niche imaginable. We don't use PBNs. We don't
                use automated outreach. Every single placement is negotiated by hand,
                reviewed for quality, and placed on a real site with real traffic.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                The result? Links your clients will actually be proud of — editorial
                mentions on authority sites that strengthen rankings across both Google
                and AI-driven search.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6">
                {[
                  { value: '150K+', label: 'Links Placed' },
                  { value: '2,500+', label: 'Happy Clients' },
                  { value: '8+', label: 'Years in Business' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-extrabold text-indigo-600">{stat.value}</p>
                    <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: values/differentiators */}
            <div className="space-y-4">
              {[
                {
                  icon: Shield,
                  iconColor: 'text-indigo-600',
                  iconBg: 'bg-indigo-50',
                  title: '100% Manually Vetted Publishers',
                  desc: 'Every site in our marketplace is reviewed by our team. We check traffic, content quality, and editorial standards before a site goes live.',
                },
                {
                  icon: Globe,
                  iconColor: 'text-violet-600',
                  iconBg: 'bg-violet-50',
                  title: 'Real Sites with Real Traffic',
                  desc: 'No PBNs, no link farms. Only genuine editorial placements on websites that your clients would recognize and respect.',
                },
                {
                  icon: BarChart3,
                  iconColor: 'text-indigo-600',
                  iconBg: 'bg-indigo-50',
                  title: 'Transparent Metrics & Reporting',
                  desc: 'Full visibility into DR, traffic, niche, and pricing. Plus month-to-month campaign reports so you always know what you\'re getting.',
                },
                {
                  icon: Handshake,
                  iconColor: 'text-amber-600',
                  iconBg: 'bg-amber-50',
                  title: 'Dedicated Account Management',
                  desc: 'Every client gets a dedicated link strategist who understands your goals, your niche, and your budget.',
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-4 rounded-xl border border-slate-200/80 bg-white p-5 shadow-soft"
                >
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}>
                    <item.icon size={22} className={item.iconColor} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - process steps */}
      <section className="relative w-full overflow-hidden bg-slate-900 px-4 py-16 sm:px-6 lg:py-24">
        {/* Grid pattern overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Corner glows */}
        <div className="pointer-events-none absolute -left-20 top-0 h-60 w-60 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-violet-500/8 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              How It Works
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
              From strategy to placement — a simple, transparent process.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {[
              {
                step: '01',
                icon: Target,
                color: 'from-indigo-500 to-indigo-600',
                title: 'Tell Us Your Goals',
                desc: 'Share your niche, target keywords, and budget. We\'ll build a custom strategy tailored to your campaign.',
              },
              {
                step: '02',
                icon: Search,
                color: 'from-violet-500 to-violet-600',
                title: 'We Find the Sites',
                desc: 'Our team hand-selects publishers from our vetted marketplace that match your niche and metric requirements.',
              },
              {
                step: '03',
                icon: ClipboardCheck,
                color: 'from-indigo-500 to-indigo-600',
                title: 'Review & Approve',
                desc: 'You get full transparency. Review every placement, anchor text, and target page before we proceed.',
              },
              {
                step: '04',
                icon: Rocket,
                color: 'from-amber-500 to-amber-600',
                title: 'Links Go Live',
                desc: 'We handle outreach, content, and placement. You get live links, full reporting, and ranking improvements.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative text-center"
              >
                {/* Connector line */}
                {i < 3 && (
                  <div className="pointer-events-none absolute left-[calc(50%+32px)] top-8 hidden h-px w-[calc(100%-64px)] bg-gradient-to-r from-slate-700 to-slate-800 md:block" />
                )}
                <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} shadow-lg`}>
                  <item.icon size={28} className="text-white" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                  Step {item.step}
                </p>
                <h3 className="mt-2 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA under process */}
          <div className="mt-14 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
            >
              Start Your Campaign
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Our Services - ContentStudio "All the extras" style */}
      <section className="relative w-full overflow-hidden px-4 py-16 sm:px-6 lg:py-20" style={{ background: 'linear-gradient(135deg, #FFF5EB 0%, #FFF0F5 30%, #F0EAFF 60%, #EBF4FF 100%)' }}>
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -left-10 top-10 h-40 w-40 rounded-full bg-amber-200/20 blur-2xl" />
        <div className="pointer-events-none absolute -right-10 bottom-10 h-48 w-48 rounded-full bg-indigo-200/20 blur-2xl" />
        {/* Floating dots */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-[10%] top-[20%] h-3 w-3 rounded-full bg-indigo-300/40"
        />
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="pointer-events-none absolute right-[15%] top-[30%] h-2.5 w-2.5 rounded-full bg-violet-300/40"
        />
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="pointer-events-none absolute right-[25%] bottom-[20%] h-2 w-2 rounded-full bg-rose-300/40"
        />
        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Centered heading */}
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              What we offer
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to build authority
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Choose custom campaigns, guest post access, and premium outreach services -
              all backed by vetted publishers and transparent metrics.
            </p>
          </div>

          {/* Service cards - horizontal row */}
          <div className="relative mt-16">
            <div className="relative z-10 mx-auto mt-8 grid max-w-4xl gap-5 md:grid-cols-2">
              {services.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    to={s.href}
                    className="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white px-6 py-8 text-center shadow-soft transition hover:border-indigo-200 hover:shadow-lg"
                  >
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${s.iconBg} ${s.iconColor} transition group-hover:scale-110`}
                    >
                      <s.icon size={26} />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-900">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition group-hover:gap-2.5">
                      {s.label}
                      <ArrowRight size={14} />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Trust line */}
          <p className="mt-10 text-center text-sm text-slate-400">
            Trusted by <strong className="font-semibold text-slate-600">2,500+</strong> agencies and brands worldwide
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 lg:px-8">

      {/* Testimonials - ContentStudio style: clean, centered, one-at-a-time */}
      <section className="relative py-4">
        {/* Decorative quote marks */}
        <div className="pointer-events-none absolute left-[5%] top-16 text-8xl font-serif leading-none text-indigo-100/50">&ldquo;</div>
        <div className="pointer-events-none absolute right-[5%] bottom-8 text-8xl font-serif leading-none text-indigo-100/50">&rdquo;</div>
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Loved by 2,500+ agencies worldwide
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-slate-500">
            See why SEO teams and agencies trust Dr. Backlink for their link building campaigns.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[300px,1fr] lg:items-stretch">
          <div className="flex h-full items-center justify-center rounded-2xl">
            <img
              src="/vector.svg"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain"
            />
          </div>
          <TestimonialsSlider />
        </div>
      </section>

      </div>

      {/* CTA - Replug style: full-width dark bg, gradient blobs, app preview */}
      <section className="relative w-full overflow-hidden bg-slate-950 px-4 py-20 sm:px-6 lg:py-28">
        {/* Decorative gradient blobs */}
        <div
          className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FDE9D3 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #CCFFEB 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #D7FEFF 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #E8DBFF 0%, transparent 70%)' }}
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Copy */}
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Get started with Dr. Backlink today
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
              Discover how easy it is to build authority with high-quality, vetted backlinks.
              Browse publishers, launch campaigns, and scale your rankings — all from one dashboard.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
              >
                Start Free Trial
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-8 py-4 text-base font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
              >
                Browse Marketplace
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              No credit card required &middot; Cancel anytime
            </p>
          </div>

          {/* App preview mockup */}
          <div className="relative mx-auto mt-14 max-w-4xl">
            {/* Glow behind preview */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-b from-indigo-500/20 via-blue-500/10 to-transparent blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-500/70" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/70" />
                  <span className="h-3 w-3 rounded-full bg-indigo-500/70" />
                </div>
                <div className="ml-3 flex-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs text-slate-500">
                  app.drbacklink.com/marketplace
                </div>
              </div>

              {/* Fake dashboard content */}
              <div className="p-5 sm:p-6">
                {/* Top bar */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-5 w-32 rounded bg-slate-800" />
                    <div className="mt-2 h-3 w-48 rounded bg-slate-800/60" />
                  </div>
                  <div className="h-9 w-28 rounded-lg bg-indigo-500/30" />
                </div>

                {/* Stats row */}
                <div className="mt-6 grid grid-cols-4 gap-3">
                  {[
                    { label: 'Publishers', val: '10,248', color: 'text-indigo-400' },
                    { label: 'Avg DR', val: '62', color: 'text-violet-400' },
                    { label: 'Links Built', val: '1,847', color: 'text-indigo-400' },
                    { label: 'Campaigns', val: '24', color: 'text-amber-400' },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl bg-slate-800/50 p-3">
                      <p className="text-xs text-slate-500">{s.label}</p>
                      <p className={`mt-1 text-lg font-bold ${s.color}`}>{s.val}</p>
                    </div>
                  ))}
                </div>

                {/* Table preview */}
                <div className="mt-5 overflow-hidden rounded-xl border border-slate-800">
                  <div className="grid grid-cols-5 gap-4 bg-slate-800/40 px-4 py-2.5 text-xs font-medium text-slate-500">
                    <span>Publisher</span>
                    <span>DR</span>
                    <span>Traffic</span>
                    <span>Niche</span>
                    <span>Price</span>
                  </div>
                  {[
                    { site: 'saasweekly.io', dr: '68', traffic: '120K', niche: 'SaaS', price: '$320' },
                    { site: 'techpulse.io', dr: '72', traffic: '85K', niche: 'Tech', price: '$280' },
                    { site: 'marketerhub.com', dr: '55', traffic: '64K', niche: 'Marketing', price: '$195' },
                  ].map((row, i) => (
                    <div
                      key={row.site}
                      className={`grid grid-cols-5 gap-4 px-4 py-3 text-sm ${
                        i < 2 ? 'border-b border-slate-800/50' : ''
                      }`}
                    >
                      <span className="font-medium text-slate-300">{row.site}</span>
                      <span className="text-indigo-400">{row.dr}</span>
                      <span className="text-slate-400">{row.traffic}</span>
                      <span className="text-slate-400">{row.niche}</span>
                      <span className="font-semibold text-indigo-400">{row.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
