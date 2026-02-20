import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Globe,
  Shield,
  TrendingUp,
  Users,
  Star,
  BarChart3,
  Zap,
  ChevronDown,
  Target,
  Search,
  Pen,
  Send,
} from 'lucide-react';

const benefits = [
  {
    icon: Globe,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
    title: 'Real Sites, Real Traffic',
    desc: 'Every publisher is manually vetted — real editorial sites with genuine organic traffic and engaged audiences.',
  },
  {
    icon: Shield,
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    title: '100% Whitehat Outreach',
    desc: 'We use direct publisher relationships — no PBNs, no link farms, no automated outreach. Just real blogger outreach.',
  },
  {
    icon: BarChart3,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10',
    title: 'Transparent Metrics',
    desc: 'Full visibility into domain rating, organic traffic, niche relevance, and pricing before you commit.',
  },
  {
    icon: TrendingUp,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    title: 'Rankings That Stick',
    desc: 'Editorial placements on authority sites that strengthen signals for both traditional and AI-powered search.',
  },
  {
    icon: Users,
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
    title: 'Dedicated Strategist',
    desc: 'Every campaign gets a personal link strategist who manages outreach, content, and placement end-to-end.',
  },
  {
    icon: Zap,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    title: 'Fast Turnaround',
    desc: 'Most guest post placements go live within 2–4 weeks. Rush options available for time-sensitive campaigns.',
  },
];

const processSteps = [
  {
    icon: Target,
    color: 'from-indigo-500 to-indigo-600',
    title: 'Share Your Goals',
    desc: 'Tell us your niche, target keywords, DR requirements, and budget. We\'ll scope a custom plan.',
  },
  {
    icon: Search,
    color: 'from-violet-500 to-violet-600',
    title: 'We Match Publishers',
    desc: 'Our team hand-selects sites from our vetted marketplace that align with your niche and metrics.',
  },
  {
    icon: Pen,
    color: 'from-indigo-500 to-indigo-600',
    title: 'Content & Outreach',
    desc: 'We write (or you provide) SEO-optimized content and coordinate directly with publishers.',
  },
  {
    icon: Send,
    color: 'from-amber-500 to-amber-600',
    title: 'Placement & Reporting',
    desc: 'Your guest post goes live with your target anchor and URL. Full reporting delivered to your dashboard.',
  },
];

const faqs = [
  {
    q: 'What kind of sites will my guest posts appear on?',
    a: 'Only real, editorially managed websites with genuine organic traffic. Every site is manually reviewed by our team for content quality, traffic metrics, and editorial standards before it enters our marketplace.',
  },
  {
    q: 'Do you write the content or do I need to provide it?',
    a: 'Content creation is included in all our packages. Our in-house writers create SEO-optimized articles tailored to each publisher\'s audience. You can also provide your own content if you prefer.',
  },
  {
    q: 'How long does it take for a guest post to go live?',
    a: 'Most placements go live within 2–4 weeks from approval. This includes content creation, publisher outreach, editorial review, and publication. Rush options are available for time-sensitive campaigns.',
  },
  {
    q: 'Are these links permanent?',
    a: 'Yes. All our guest post placements are permanent, do-follow links embedded in real editorial content. If a link is ever removed, we replace it at no additional cost.',
  },
  {
    q: 'Can I choose the anchor text and target URL?',
    a: 'Absolutely. You have full control over your anchor text and target URL. Our strategists also provide anchor text guidance to ensure a natural, diversified link profile.',
  },
  {
    q: 'Do you offer bulk discounts?',
    a: 'Yes. We offer volume pricing for agencies and brands running larger campaigns. Contact us for a custom quote based on your monthly volume.',
  },
];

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

export function GuestPostsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 px-4 py-20 sm:px-6 lg:py-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 50% at 50% 40%, rgba(99,102,241,0.15), transparent 60%), radial-gradient(ellipse 30% 30% at 70% 20%, rgba(139,92,246,0.1), transparent 50%)',
          }}
        />
        {/* Concentric ring */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-500/[0.06]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-500/[0.08]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
            <FileText size={14} />
            Guest Post Services
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Real Blogger Outreach on{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              Real Blogs
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
            Get high-quality guest post placements on vetted, editorial websites with real
            organic traffic. No PBNs, no link farms — just genuine authority building.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
            >
              Browse Publishers
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-7 py-3.5 text-base font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            >
              Get a Custom Quote
            </Link>
          </div>
          {/* Trust */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
              ))}
              <span className="ml-1 text-slate-400">4.9/5 rating</span>
            </div>
            <span className="text-slate-700">|</span>
            <span><strong className="text-slate-300">50K+</strong> guest posts placed</span>
            <span className="text-slate-700">|</span>
            <span><strong className="text-slate-300">10K+</strong> vetted publishers</span>
          </div>
        </div>
      </section>

      {/* Benefits grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-600">
            Why Choose Us
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Guest posting done right
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            We've placed 50,000+ guest posts over 8 years. Here's why agencies and brands
            keep coming back.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition hover:shadow-lg"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${b.bg}`}>
                <b.icon size={24} className={b.color} />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Our Guest Post Promise */}
      <section className="relative w-full overflow-hidden px-4 py-16 sm:px-6 lg:py-24" style={{ background: 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 40%, #FDF2F8 70%, #FFF7ED 100%)' }}>
        {/* Decorative elements */}
        <div className="pointer-events-none absolute -left-16 top-20 h-64 w-64 rounded-full bg-indigo-200/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-16 bottom-10 h-56 w-56 rounded-full bg-violet-200/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-medium text-indigo-600 shadow-sm"
            >
              Our Promise
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Our Guest Post Promise
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mx-auto mt-4 max-w-2xl text-lg text-slate-500"
            >
              Every placement we deliver comes with these guarantees — no exceptions.
            </motion.p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                emoji: '🔒',
                title: 'Permanent Do-Follow Links',
                desc: 'Every guest post includes a permanent, do-follow backlink. If a link is ever removed, we replace it free of charge.',
                gradient: 'from-indigo-500 to-indigo-600',
              },
              {
                emoji: '✍️',
                title: 'Original, Human-Written Content',
                desc: 'No AI slop, no spun articles. Every guest post is written by experienced writers tailored to the publisher\'s audience.',
                gradient: 'from-violet-500 to-violet-600',
              },
              {
                emoji: '📊',
                title: 'Verified Traffic & Metrics',
                desc: 'We verify organic traffic, domain rating, and content quality before a site enters our marketplace. No inflated numbers.',
                gradient: 'from-indigo-500 to-indigo-600',
              },
              {
                emoji: '🎯',
                title: 'Your Anchor, Your URL',
                desc: 'Full control over anchor text and target URL, with expert guidance to maintain a natural, penalty-safe link profile.',
                gradient: 'from-amber-500 to-amber-600',
              },
              {
                emoji: '⚡',
                title: '2–4 Week Delivery',
                desc: 'From approval to live publication in 2–4 weeks. Rush delivery available for time-sensitive campaigns.',
                gradient: 'from-rose-500 to-rose-600',
              },
              {
                emoji: '🛡️',
                title: 'Full Transparency & Reporting',
                desc: 'Live link URLs, publisher metrics, and campaign reports delivered to your dashboard. No black boxes, ever.',
                gradient: 'from-blue-500 to-blue-600',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-white/80 bg-white/70 p-6 shadow-soft backdrop-blur-sm transition hover:shadow-lg"
              >
                {/* Top gradient accent bar */}
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.gradient}`} />

                <div className="relative">
                  <span className="text-3xl">{item.emoji}</span>
                  <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.desc}</p>
                </div>

                {/* Hover glow */}
                <div className={`pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${item.gradient} opacity-0 blur-3xl transition-opacity group-hover:opacity-10`} />
              </motion.div>
            ))}
          </div>

          {/* Bottom trust bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-white/80 bg-white/60 px-6 py-5 text-sm text-slate-600 shadow-soft backdrop-blur-sm"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-indigo-500" />
              <span>No PBNs or link farms</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-indigo-500" />
              <span>No long-term contracts</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-indigo-500" />
              <span>100% money-back guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-indigo-500" />
              <span>Free link replacement</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative w-full overflow-hidden bg-slate-900 px-4 py-16 sm:px-6 lg:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              How Guest Posting Works
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
              A simple 4-step process from strategy to live placement.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {processSteps.map((step, i) => (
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
                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} shadow-lg`}
                >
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

      {/* FAQ */}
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

      {/* Bottom CTA */}
      <section className="relative w-full overflow-hidden bg-slate-950 px-4 py-16 sm:px-6 lg:py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(99,102,241,0.1), transparent 60%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to build real authority?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
            Join 2,500+ agencies using Dr. Backlink for guest post placements on
            vetted, high-authority publishers.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark"
            >
              Browse Publishers
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/50 px-8 py-4 text-base font-semibold text-slate-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
