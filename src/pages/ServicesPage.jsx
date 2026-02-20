import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Link2, FileText, Crown, Sparkles } from 'lucide-react';
import { HeroBackgroundAnimation } from '../components/ui/HeroBackgroundAnimation';

const services = [
  {
    id: 'abc-plus',
    icon: Link2,
    title: 'ABC Plus',
    tagline: 'Fully custom link building campaigns delivered by our experts',
    description:
      'Hand-crafted campaigns with competitor analysis, anchor text roadmaps, and transparent reporting. Ideal for brands ready to scale authority with a dedicated team.',
    features: [
      'Custom competitor link analysis',
      'Exact anchor text roadmap',
      'Hand-selected links with discounts',
      'Month-to-month transparent reporting',
    ],
    cta: 'Learn more',
    href: '/contact',
    iconBg: 'bg-pastel-blue',
    iconColor: 'text-blue-600',
    cardBg: 'bg-white',
    accent: 'from-pastel-blue/20 to-pastel-indigo/20',
  },
  {
    id: 'guest-posts',
    icon: FileText,
    title: 'Guest Post Services',
    tagline: 'Access real websites with powerful metrics in your niche',
    description:
      'Placements on vetted publishers with real traffic and editorial standards. Every site is manually reviewed for quality, relevance, and long-term value.',
    features: [
      'Real sites with real audiences',
      'Direct outreach and manual review',
      'Quality, relevance, and long-term value',
      'Editorial mentions for rankings and AI search',
    ],
    cta: 'Browse marketplace',
    href: '/marketplace',
    iconBg: 'bg-pastel-violet',
    iconColor: 'text-violet-600',
    cardBg: 'bg-white',
    accent: 'from-pastel-violet/20 to-pastel-purple/20',
  },
  {
    id: 'abc-platinum',
    icon: Crown,
    title: 'ABC Platinum',
    tagline: 'Premium outreach link building for high-authority placements',
    description:
      'Our white-glove outreach service earns editorial placements on DR 50–90+ sites with real traffic. Dedicated strategist, custom content, and full campaign transparency.',
    features: [
      'DR 50–90+ editorial placements',
      'White-glove outreach process',
      'Dedicated Platinum strategist',
      'Live campaign dashboard',
    ],
    cta: 'Learn more',
    href: '/abc-platinum',
    iconBg: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
    cardBg: 'bg-white',
    accent: 'from-indigo-50/40 to-teal-50/30',
  },
];

export function ServicesPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-20 top-20 h-80 w-80 rounded-full bg-indigo-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-violet-200/20 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-[36rem] h-80 w-80 -translate-x-1/2 rounded-full bg-blue-200/10 blur-3xl" />

      <div className="mx-auto max-w-6xl space-y-16 px-4 lg:px-8">
        <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 px-6 py-12 lg:px-10 lg:py-14">
          <HeroBackgroundAnimation variant="light" />
          <div className="pointer-events-none absolute right-[-4rem] top-[-4rem] h-56 w-56 rounded-full border border-indigo-200/60" />
          <div className="pointer-events-none absolute right-4 top-8 h-36 w-36 rounded-full border border-violet-200/60" />
          <div className="pointer-events-none absolute bottom-6 left-6 h-2.5 w-2.5 rounded-full bg-indigo-300/60" />
          <div className="pointer-events-none absolute bottom-16 left-16 h-2 w-2 rounded-full bg-violet-300/60" />

          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700">
            <Sparkles size={14} />
            Services
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Link building services built for serious SEO teams
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            From fully managed campaigns to curated guest post access, we offer the same
            quality and transparency that has defined authority link building for nearly a
            decade.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">Manual outreach</span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">Vetted publishers</span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">Transparent reporting</span>
          </div>
        </section>

        <section className="relative space-y-12">
          <div className="pointer-events-none absolute -left-10 top-32 h-48 w-48 rounded-full bg-indigo-100/40 blur-3xl" />
          <div className="pointer-events-none absolute -right-8 bottom-20 h-56 w-56 rounded-full bg-violet-100/40 blur-3xl" />
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`scroll-mt-24 relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br ${service.accent} ${service.cardBg} p-6 shadow-soft lg:p-8`}
            >
              <div className="pointer-events-none absolute -right-8 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-white/50 blur-2xl" />
              <div className="pointer-events-none absolute right-4 top-4 h-16 w-16 rounded-xl border border-white/70" />
              <div className="pointer-events-none absolute right-8 top-8 h-2 w-2 rounded-full bg-indigo-300/70" />

              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${service.iconBg} ${service.iconColor}`}>
                      <service.icon size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900">
                        {service.title}
                      </h2>
                      <p className="text-sm text-slate-500">{service.tagline}</p>
                    </div>
                  </div>
                  <p className="text-slate-600">{service.description}</p>
                  <ul className="grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={service.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
                  >
                    {service.cta}
                    <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="hidden w-full max-w-[240px] shrink-0 rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-sm lg:block">
                  <div className="mb-3 h-2 w-24 rounded-full bg-slate-200" />
                  <div className="space-y-2">
                    <div className="h-2 w-full rounded-full bg-indigo-200/70" />
                    <div className="h-2 w-4/5 rounded-full bg-violet-200/70" />
                    <div className="h-2 w-3/5 rounded-full bg-blue-200/70" />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="h-12 rounded-lg bg-indigo-100/70" />
                    <div className="h-12 rounded-lg bg-violet-100/70" />
                    <div className="h-12 rounded-lg bg-blue-100/70" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </section>

        <section className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-pastel-blue/30 to-pastel-violet/20 p-6 text-center shadow-soft lg:p-10">
          <div className="pointer-events-none absolute left-8 top-8 h-3 w-3 rounded-full bg-indigo-300/60" />
          <div className="pointer-events-none absolute right-10 top-10 h-2.5 w-2.5 rounded-full bg-violet-300/60" />
          <div className="pointer-events-none absolute bottom-8 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full border border-indigo-200/70" />
          <h2 className="text-lg font-semibold text-slate-900">
            Not sure which option fits?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Share your goals and budget. We'll recommend the right service and outline a
            plan.
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark"
          >
            Get in touch
          </Link>
        </section>
      </div>
    </div>
  );
}
