import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeroBackgroundAnimation } from '../components/ui/HeroBackgroundAnimation';

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    priceMonthly: 79,
    priceOnetime: 249,
    label: 'For solo SEOs testing curated links.',
    features: [
      'Up to 5 inquiries / mo',
      'Access to core marketplace',
      'Email support',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    recommended: true,
    priceMonthly: 199,
    priceOnetime: 699,
    label: 'For agencies and in-house teams scaling link building.',
    features: [
      'Up to 20 inquiries / mo',
      'Priority slots on top publishers',
      'Slack support & reporting exports',
    ],
  },
  {
    id: 'agency',
    name: 'Agency',
    priceMonthly: 399,
    priceOnetime: 1399,
    label: 'For link building teams managing multiple brands.',
    features: [
      'Unlimited inquiries',
      'Custom publisher lists & QA',
      'Dedicated account strategist',
    ],
  },
];

export function PricingPage() {
  return (
    <>
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 px-4 py-16 sm:px-6 lg:py-20">
        <HeroBackgroundAnimation />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
            Pricing
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Simple pricing for serious backlinks
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            Choose between monthly access or one-time campaigns. No contracts. No
            minimums.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 lg:px-8">
        <ToggleablePlans />

        <div className="mx-auto my-16 grid max-w-5xl gap-6 lg:grid-cols-[300px,minmax(0,1fr)] lg:items-stretch">
          <div className="hidden h-full items-center justify-center rounded-2xl lg:flex">
            <img
              src="/vector.svg"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain"
            />
          </div>
          <section className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Feature comparison
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                    <th className="py-3 pr-4">Feature</th>
                    {PLANS.map((p) => (
                      <th key={p.id} className="px-4 py-3 text-center">
                        {p.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {[
                    'Inquiries included / mo',
                    'Access to marketplace',
                    'Priority support',
                    'Custom publisher curation',
                  ].map((feature) => (
                    <tr key={feature}>
                      <td className="py-3 pr-4">{feature}</td>
                      {PLANS.map((p) => (
                        <td key={p.id} className="px-4 py-3 text-center">
                          ✓
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

function ToggleablePlans() {
  const [billing, setBilling] = useState('monthly');

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="inline-flex items-center rounded-full bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              billing === 'monthly'
                ? 'bg-white text-slate-900 shadow-soft'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling('onetime')}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              billing === 'onetime'
                ? 'bg-white text-slate-900 shadow-soft'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            One-time
          </button>
        </div>
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
          Save more with one-time campaigns
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {PLANS.map((plan) => (
          <motion.div
            key={plan.id}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.15 }}
            className={`flex flex-col rounded-2xl border bg-white p-6 shadow-soft ${
              plan.recommended
                ? 'border-brand ring-2 ring-brand/20'
                : 'border-slate-200'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">{plan.name}</h2>
                {plan.recommended && (
                  <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-semibold text-brand">
                    Recommended
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-600">{plan.label}</p>
              <p className="text-2xl font-bold text-slate-900">
                ${billing === 'monthly' ? plan.priceMonthly : plan.priceOnetime}
                <span className="text-sm font-normal text-slate-500">
                  {billing === 'monthly' ? ' /mo' : ' one-time'}
                </span>
              </p>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-slate-600">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className={`mt-6 block w-full rounded-full py-2.5 text-center text-sm font-semibold transition ${
                plan.recommended
                  ? 'bg-brand text-white hover:bg-brand-dark'
                  : 'bg-brand text-white hover:bg-brand-dark'
              }`}
            >
              Get in touch
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
