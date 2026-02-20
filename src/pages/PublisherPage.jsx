import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MetricBadge } from '../components/ui/Badge';
import { ArrowLeft } from 'lucide-react';
import { openEmailDraft } from '../utils/email';

const DEMO_PUBLISHER = {
  id: 'saas-weekly',
  website: 'saasweekly.io',
  description:
    'Weekly stories on SaaS growth, onboarding, retention, and product-led experimentation. Strong newsletter and organic search reach.',
  dr: 68,
  da: 65,
  traffic: '120k',
  price: 320,
  tat: '7–10 business days',
  placements: ['Guest post', 'Link insertion', 'Resource page'],
  guidelines: [
    'No casino, CBD, or adult content.',
    'Serious SaaS / B2B topics only.',
    'Editorial review by in-house team.',
  ],
};

export function PublisherPage() {
  const { id } = useParams();
  const publisher = DEMO_PUBLISHER;
  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const website = String(formData.get('website') || '').trim();
    const anchor = String(formData.get('anchor') || '').trim();
    const placement = String(formData.get('placement') || '').trim();
    const notes = String(formData.get('notes') || '').trim();
    if (!website || !anchor) return;

    openEmailDraft({
      subject: `Publisher Inquiry - ${publisher.website}`,
      lines: [
        `Publisher ID: ${id}`,
        `Publisher Website: ${publisher.website}`,
        `Your Website: ${website}`,
        `Target Anchor: ${anchor}`,
        `Preferred Placement: ${placement || 'Not specified'}`,
        '',
        'Notes:',
        notes || 'Not provided',
      ],
    });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 lg:px-8">
      <Link
        to="/marketplace"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={16} />
        Back to marketplace
      </Link>

      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="flex-1 space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Publisher overview
                </p>
                <h1 className="mt-1 text-xl font-semibold text-slate-900">
                  {publisher.website}
                  <span className="ml-2 text-sm font-normal text-slate-500">
                    · ID: {id}
                  </span>
                </h1>
              </div>
              <div className="flex flex-wrap gap-2">
                <MetricBadge label="DR" value={publisher.dr} tone="success" />
                <MetricBadge label="Traffic" value={publisher.traffic} />
                <MetricBadge label="Price" value={`$${publisher.price}`} />
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-600">{publisher.description}</p>
          </section>

          <section className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                SEO metrics
              </p>
              <div className="mt-3 space-y-2">
                <MetricRow label="DR (Ahrefs)" value={publisher.dr} />
                <MetricRow label="DA (Moz)" value={publisher.da} />
                <MetricRow label="Organic traffic" value={publisher.traffic} />
                <MetricRow label="Avg. referring domains" value="1.2k" />
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:col-span-2">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Sample article preview
              </p>
              <div className="mt-3 rounded-xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">
                  How we grew signups 42% with a friction audit
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  A teardown of a mid-market SaaS signup flow – covering steps we
                  removed, messaging we clarified, and experiments that moved the
                  needle.
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Link placements within body + author bio.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Link placement details
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                  {publisher.placements.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Turnaround time
                </p>
                <p className="mt-2 text-sm text-slate-700">{publisher.tat}</p>
                <p className="mt-1 text-xs text-slate-500">
                  Starts after content approved and invoice paid. Revisions within 3
                  business days.
                </p>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Editorial guidelines
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                {publisher.guidelines.map((g) => (
                  <li key={g}>• {g}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <motion.aside
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="sticky top-24 h-fit w-full space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft lg:w-80"
        >
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Inquiry
          </p>
          <p className="text-sm text-slate-600">
            Place a non-binding backlink inquiry. We'll confirm availability, anchor
            text, and final pricing.
          </p>
          <form className="space-y-3" onSubmit={handleInquirySubmit}>
            <Field label="Website URL">
              <input
                name="website"
                placeholder="https://your-site.com"
                className="input text-sm"
                required
              />
            </Field>
            <Field label="Target anchor">
              <input
                name="anchor"
                placeholder="Best SaaS analytics tool"
                className="input text-sm"
                required
              />
            </Field>
            <Field label="Preferred placement">
              <select name="placement" className="input text-sm">
                {publisher.placements.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </Field>
            <Field label="Notes">
              <textarea
                name="notes"
                rows={3}
                placeholder="Context, target pages, or requirements…"
                className="input resize-none text-sm"
              />
            </Field>
            <button
              type="submit"
              className="w-full rounded-full bg-brand py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark"
            >
              Submit inquiry
            </button>
            <p className="text-xs text-slate-500">
              Submitting opens your email app to send the inquiry to rajdesigner025@gmail.com.
            </p>
          </form>
        </motion.aside>
      </div>
    </div>
  );
}

function MetricRow({ label, value }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}
