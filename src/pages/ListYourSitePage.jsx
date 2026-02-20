import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Handshake, ShieldCheck, Globe, BarChart3, Link2 } from 'lucide-react';
import { Toast } from '../components/ui/Toast';
import { HeroBackgroundAnimation } from '../components/ui/HeroBackgroundAnimation';
import { openEmailDraft } from '../utils/email';

const partnerPoints = [
  {
    icon: Clock,
    title: 'Responsive turnaround',
    desc: 'Be responsive and able to publish quickly when content is approved.',
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    icon: Handshake,
    title: 'Easy collaboration',
    desc: 'Maintain clear communication and smooth coordination with our team.',
    color: 'bg-violet-100 text-violet-600',
  },
  {
    icon: ShieldCheck,
    title: 'Editorial standards',
    desc: 'Keep your site clean, trustworthy, and aligned with white-hat quality.',
    color: 'bg-blue-100 text-blue-600',
  },
];

export function ListYourSitePage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    website: '',
    siteDescription: '',
    monthlyTraffic: '',
    referringDomains: '',
    domainRating: '',
    wordpressLogin: '',
    noWriteForUs: false,
    hasSsl: false,
    noGamblingContent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !form.name ||
      !form.email ||
      !form.website ||
      !form.monthlyTraffic ||
      !form.referringDomains ||
      !form.domainRating
    ) {
      return;
    }
    openEmailDraft({
      subject: 'New List Your Site Application',
      lines: [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Website: ${form.website}`,
        `Monthly Traffic: ${form.monthlyTraffic}`,
        `Referring Domains: ${form.referringDomains}`,
        `Domain Rating: ${form.domainRating}`,
        `WordPress Login Access: ${form.wordpressLogin || 'Not specified'}`,
        '',
        'Checks:',
        `- No "write for us" style invitations: ${form.noWriteForUs ? 'Yes' : 'No'}`,
        `- SSL enabled: ${form.hasSsl ? 'Yes' : 'No'}`,
        `- No gambling content: ${form.noGamblingContent ? 'Yes' : 'No'}`,
        '',
        'Site Description:',
        form.siteDescription || 'Not provided',
      ],
    });
    setSubmitted(true);
  };

  return (
    <>
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 px-4 py-16 sm:px-6 lg:py-20">
        <HeroBackgroundAnimation />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
            Publisher Program
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            List Your Site with Dr. Backlink
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            Have a quality site with real traffic? Apply to become a publishing partner.
            Our team reviews every submission carefully.
          </p>
        </div>
      </section>

      <div className="mx-auto -mt-10 relative z-10 max-w-6xl space-y-8 px-4 pb-16 lg:px-8">
        <section className="grid gap-4 md:grid-cols-3">
          {partnerPoints.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}>
                <item.icon size={20} />
              </div>
              <h2 className="mt-3 text-base font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
            </motion.div>
          ))}
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr),minmax(0,1.2fr)]">
          <div className="flex h-full flex-col">
            <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-indigo-50/60 via-white to-violet-50/40 p-6 shadow-soft lg:p-8">
              <h2 className="text-xl font-bold text-slate-900">Your site should:</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <Globe size={16} className="mt-0.5 shrink-0 text-indigo-500" />
                  Have at least 1,000 monthly organic visitors (Ahrefs).
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0 text-indigo-500" />
                  Be 100% white-hat and free of penalties.
                </li>
                <li className="flex items-start gap-2">
                  <BarChart3 size={16} className="mt-0.5 shrink-0 text-indigo-500" />
                  Show solid quality metrics and consistent traffic.
                </li>
                <li className="flex items-start gap-2">
                  <Link2 size={16} className="mt-0.5 shrink-0 text-indigo-500" />
                  Avoid “write for us/guest post” labels in key site areas.
                </li>
              </ul>
            </section>
            <div className="mt-6 hidden flex-1 items-center justify-center lg:flex">
              <img
                src="/vector.svg"
                alt=""
                aria-hidden="true"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft lg:p-8"
          >
            <h2 className="text-xl font-bold text-slate-900">Apply Today</h2>
            <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" required>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="input"
                    placeholder="John Doe"
                  />
                </Field>
                <Field label="Email" required>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="input"
                    placeholder="email@domain.com"
                  />
                </Field>
              </div>

              <Field label="Website URL" required>
                <input
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  className="input"
                  placeholder="https://domain.com"
                />
              </Field>

              <Field label="Site Description">
                <textarea
                  name="siteDescription"
                  rows={4}
                  value={form.siteDescription}
                  onChange={handleChange}
                  className="input resize-none"
                  placeholder="Tell us about your website, niche, and content quality."
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Monthly Traffic" required>
                  <input
                    name="monthlyTraffic"
                    value={form.monthlyTraffic}
                    onChange={handleChange}
                    className="input"
                    placeholder="Min 1K (Ahrefs)"
                  />
                </Field>
                <Field label="Referring Domains" required>
                  <input
                    name="referringDomains"
                    value={form.referringDomains}
                    onChange={handleChange}
                    className="input"
                    placeholder="Min 50 (Ahrefs)"
                  />
                </Field>
                <Field label="Domain Rating" required>
                  <input
                    name="domainRating"
                    value={form.domainRating}
                    onChange={handleChange}
                    className="input"
                    placeholder="Min 10 (Ahrefs)"
                  />
                </Field>
              </div>

              <Field label="I can provide WordPress logins">
                <select name="wordpressLogin" value={form.wordpressLogin} onChange={handleChange} className="input">
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </Field>

              <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <label className="flex items-start gap-2 text-sm text-slate-600">
                  <input type="checkbox" name="noWriteForUs" checked={form.noWriteForUs} onChange={handleChange} className="mt-0.5" />
                  I confirm my site does not show “write for us” or similar invitations.
                </label>
                <label className="flex items-start gap-2 text-sm text-slate-600">
                  <input type="checkbox" name="hasSsl" checked={form.hasSsl} onChange={handleChange} className="mt-0.5" />
                  My site has an active SSL certificate.
                </label>
                <label className="flex items-start gap-2 text-sm text-slate-600">
                  <input type="checkbox" name="noGamblingContent" checked={form.noGamblingContent} onChange={handleChange} className="mt-0.5" />
                  My site does not publish gambling content.
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-brand py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark"
              >
                Send message
              </button>
              <p className="text-xs text-slate-500">
                Submitting opens your email app with this application prefilled.
              </p>
            </form>
          </motion.section>
        </div>
      </div>

      <Toast
        open={submitted}
        onClose={() => setSubmitted(false)}
        message="Email draft opened to rajdesigner025@gmail.com. Please click send in your mail app."
      />
    </>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-slate-700">
        {label} {required && <span className="text-rose-500">*</span>}
      </span>
      {children}
    </label>
  );
}
