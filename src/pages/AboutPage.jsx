import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, Target, Shield, Sparkles, CheckCircle2 } from 'lucide-react';
import { HeroBackgroundAnimation } from '../components/ui/HeroBackgroundAnimation';

const values = [
  {
    icon: Award,
    title: 'Quality over quantity',
    text: 'Every placement is secured through direct outreach and manual review. Real sites, real audiences—no automated listings.',
    iconBg: 'bg-pastel-amber',
    iconColor: 'text-amber-700',
  },
  {
    icon: Users,
    title: 'Vetted publisher network',
    text: 'We’ve built relationships with publishers across industries. These editorial mentions reinforce authority for both traditional and AI-powered search.',
    iconBg: 'bg-pastel-blue',
    iconColor: 'text-blue-600',
  },
  {
    icon: Target,
    title: 'Transparent metrics',
    text: 'DR, traffic, niche, and pricing are clear up front. You know exactly what you’re getting before you commit.',
    iconBg: 'bg-pastel-blue',
    iconColor: 'text-indigo-600',
  },
  {
    icon: Shield,
    title: 'Long-term value',
    text: 'We focus on placements that strengthen rankings and brand credibility—not short-term tricks that risk penalties.',
    iconBg: 'bg-pastel-violet',
    iconColor: 'text-violet-600',
  },
];

const stats = [
  { value: '8+ years', label: 'Of link building expertise' },
  { value: '50K+', label: 'Editorial links delivered' },
  { value: '10K+', label: 'Vetted publishers available' },
  { value: '4.9/5', label: 'Average client rating' },
];

export function AboutPage() {
  return (
    <div>
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 px-4 py-20 sm:px-6 lg:py-28">
        <HeroBackgroundAnimation />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 50% at 50% 35%, rgba(99,102,241,0.16), transparent 60%), radial-gradient(ellipse 30% 30% at 75% 25%, rgba(139,92,246,0.14), transparent 50%)',
          }}
        />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-500/[0.06]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-500/[0.08]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300"
          >
            <Sparkles size={14} />
            About Dr. Backlink
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Built for brands that want{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              real authority
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400"
          >
            We deliver editorial backlinks that strengthen rankings, increase organic
            traffic, and reinforce trust signals across search engines and AI-powered
            discovery.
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
              Start Your Campaign
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-7 py-3.5 text-base font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="relative border-b border-slate-200 bg-white px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-slate-200 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="px-6 py-8 text-center"
            >
              <p className="text-3xl font-extrabold text-indigo-600 lg:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-soft"
          >
            <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
              Our Story
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              A decade of relationship-led link building
            </h2>
            <p className="mt-4 text-slate-600">
              For nearly a decade, we’ve built direct relationships with publishers
              across industries. We focus on real editorial sites with genuine traffic
              and strict quality standards.
            </p>
            <p className="mt-3 text-slate-600">
              Every placement is manually reviewed for relevance, trust, and long-term
              SEO impact. We do not use shortcuts, automation blasts, or low-quality
              inventory.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-indigo-50/50 via-white to-violet-50/40 p-7 shadow-soft"
          >
            <h3 className="text-xl font-bold text-slate-900">How we work</h3>
            <div className="mt-5 space-y-4">
              {[
                'Deep campaign strategy aligned to your business goals',
                'Publisher selection based on quality and relevance',
                'Clear metrics and transparent reporting from day one',
                'Consistent execution designed for compounding results',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-indigo-500" />
                  <p className="text-slate-600">{point}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
            What We Stand For
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Principles behind every campaign
          </h2>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition hover:shadow-lg"
            >
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor}`}>
                <item.icon size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-950 px-4 py-16 sm:px-6 lg:py-24">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '72px 72px' }} />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-500/[0.07]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to build real authority?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Share your goals and we’ll build a strategy tailored to your niche, budget,
            and ranking targets.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
            >
              Get in touch
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-8 py-4 text-base font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            >
              View services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
