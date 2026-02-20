import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Clock, Headphones } from 'lucide-react';
import { Toast } from '../components/ui/Toast';
import { HeroBackgroundAnimation } from '../components/ui/HeroBackgroundAnimation';
import { openEmailDraft } from '../utils/email';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    website: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.website || !form.message) return;
    openEmailDraft({
      subject: 'New Contact Form Submission',
      lines: [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Website: ${form.website}`,
        `Budget: ${form.budget || 'Not specified'}`,
        '',
        'Message:',
        form.message,
      ],
    });
    setSubmitted(true);
  };

  return (
    <>
      {/* Subheader */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 px-4 py-16 sm:px-6 lg:py-20">
        <HeroBackgroundAnimation />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(99,102,241,0.15), transparent 60%), radial-gradient(ellipse 40% 30% at 80% 20%, rgba(139,92,246,0.1), transparent 50%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Get in Touch
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
            Ready to scale your link building? Tell us about your project and we'll
            craft a custom strategy that delivers real results.
          </p>
        </div>
      </section>

      <div className="mx-auto -mt-10 relative z-10 max-w-6xl grid gap-8 px-4 pb-16 lg:grid-cols-[minmax(0,1fr),minmax(0,1.2fr)] lg:px-8">
        <section className="flex flex-col justify-between space-y-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-indigo-50/60 via-white to-violet-50/40 p-6 shadow-soft lg:p-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Let's build your backlink strategy
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Share your link building goals, budget, and timelines. We'll map out a
              plan tailored to your needs—whether that's custom campaigns, guest post
              access, or premium outreach.
            </p>
          </div>

          {/* Contact info cards */}
          <div className="space-y-3">
            {[
              {
                icon: Clock,
                color: 'bg-indigo-100 text-indigo-600',
                title: 'Quick Response',
                desc: 'We reply within 1–2 business days',
              },
              {
                icon: Headphones,
                color: 'bg-violet-100 text-violet-600',
                title: 'Dedicated Support',
                desc: 'Get a personal link strategist assigned to you',
              },
              {
                icon: MessageSquare,
                color: 'bg-indigo-100 text-indigo-600',
                title: 'Free Consultation',
                desc: 'No commitment — we\'ll scope your project for free',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3 rounded-xl bg-white/80 p-3 shadow-sm">
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.color}`}>
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Illustration - inline SVG */}
          <div className="flex justify-center pt-2">
            <svg width="220" height="160" viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-90">
              {/* Desk */}
              <rect x="30" y="110" width="160" height="8" rx="4" fill="#E2E8F0" />
              {/* Monitor */}
              <rect x="60" y="40" width="100" height="65" rx="8" fill="#1E293B" />
              <rect x="66" y="46" width="88" height="50" rx="4" fill="#334155" />
              {/* Screen content - bars */}
              <rect x="74" y="56" width="30" height="4" rx="2" fill="#818CF8" />
              <rect x="74" y="64" width="50" height="4" rx="2" fill="#475569" />
              <rect x="74" y="72" width="40" height="4" rx="2" fill="#475569" />
              <rect x="74" y="80" width="20" height="4" rx="2" fill="#34D399" />
              {/* Chart dots */}
              <circle cx="130" cy="58" r="3" fill="#818CF8" />
              <circle cx="138" cy="64" r="3" fill="#A78BFA" />
              <circle cx="146" cy="56" r="3" fill="#818CF8" />
              {/* Monitor stand */}
              <rect x="100" y="105" width="20" height="8" rx="2" fill="#CBD5E1" />
              <rect x="90" y="110" width="40" height="4" rx="2" fill="#CBD5E1" />
              {/* Envelope */}
              <rect x="148" y="70" width="36" height="26" rx="4" fill="#818CF8" />
              <path d="M148 74L166 86L184 74" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
              {/* Chat bubble */}
              <rect x="16" y="55" width="32" height="22" rx="6" fill="#A78BFA" />
              <circle cx="27" cy="66" r="2" fill="white" />
              <circle cx="33" cy="66" r="2" fill="white" />
              <circle cx="39" cy="66" r="2" fill="white" />
              <path d="M22 77L18 84L28 77" fill="#A78BFA" />
              {/* Paper plane */}
              <g transform="translate(170, 25) rotate(15)">
                <path d="M0 12L24 0L8 12L14 22Z" fill="#6366F1" />
                <path d="M8 12L24 0L14 22Z" fill="#818CF8" />
              </g>
              {/* Stars */}
              <circle cx="40" cy="30" r="2.5" fill="#FBBF24" />
              <circle cx="185" cy="48" r="2" fill="#FBBF24" />
              <circle cx="20" cy="100" r="1.5" fill="#C4B5FD" />
              {/* Dots decoration */}
              <circle cx="200" cy="90" r="2" fill="#C7D2FE" />
              <circle cx="206" cy="96" r="2" fill="#DDD6FE" />
              <circle cx="200" cy="102" r="2" fill="#C7D2FE" />
            </svg>
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" required>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="input"
                  placeholder="Jane Doe"
                />
              </Field>
              <Field label="Email" required>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="input"
                  placeholder="you@company.com"
                />
              </Field>
            </div>
            <Field label="Website URL" required>
              <input
                type="url"
                name="website"
                value={form.website}
                onChange={handleChange}
                className="input"
                placeholder="https://your-site.com"
              />
            </Field>
            <Field label="Budget range">
              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className="input"
              >
                <option value="">Select range</option>
                <option value="<1k">&lt; $1k / mo</option>
                <option value="1-3k">$1k – $3k / mo</option>
                <option value="3-10k">$3k – $10k / mo</option>
                <option value=">10k">&gt; $10k / mo</option>
              </select>
            </Field>
            <Field label="Message" required>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                className="input resize-none"
                placeholder="Share your current link building approach, markets, and goals…"
              />
            </Field>
            <button
              type="submit"
              className="w-full rounded-full bg-brand py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark"
            >
              Send message
            </button>
            <p className="text-xs text-slate-500">
              Submitting opens your email app with this request prefilled.
            </p>
          </form>
        </motion.section>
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
