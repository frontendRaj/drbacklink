import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Link2, FileText, Crown, BookOpen, HelpCircle, PenLine } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { to: '/', label: 'Home' },
  {
    label: 'Services',
    dropdown: [
      { to: '/abc-plus', label: 'ABC Plus', desc: 'Custom link building campaigns', icon: Link2 },
      { to: '/guest-posts', label: 'Guest Posts', desc: 'Placements on real, vetted sites', icon: FileText },
      { to: '/abc-platinum', label: 'ABC Platinum', desc: 'Premium outreach link building', icon: Crown },
    ],
  },
  { to: '/pricing', label: 'Pricing' },
  { to: '/list-your-site', label: 'List Your Site' },
  {
    label: 'Resources',
    dropdown: [
      { to: '/about', label: 'About Us', desc: 'Our story and mission', icon: BookOpen },
      { to: '/blog', label: 'Blog', desc: 'SEO insights & strategies', icon: PenLine },
      { to: '/contact', label: 'Contact', desc: 'Get in touch with our team', icon: HelpCircle },
      { to: '/list-your-site', label: 'List Your Site', desc: 'Apply as a publisher partner', icon: Crown },
    ],
  },
];

function DropdownNav({ label, items }) {
  const [open, setOpen] = useState(false);
  const timeout = useRef(null);

  const enter = () => {
    clearTimeout(timeout.current);
    setOpen(true);
  };
  const leave = () => {
    timeout.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        type="button"
        className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 transition-colors ${
          open ? 'bg-slate-50 text-slate-900' : 'hover:bg-slate-50 hover:text-slate-900'
        }`}
      >
        {label}
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 top-full z-50 mt-1 w-72 -translate-x-1/2 rounded-xl border border-slate-200/80 bg-white p-2 shadow-lg"
          >
            {items.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition hover:bg-slate-50"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-500">
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">{item.label}</p>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-slate-800">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 lg:px-8">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src="/logo.svg" alt="Dr Backlink" className="h-11 w-auto" />
          </Link>

          {/* Desktop nav - centered */}
          <nav className="hidden items-center gap-0.5 text-sm font-medium text-slate-600 lg:flex">
            {navItems.map((item) =>
              item.dropdown ? (
                <DropdownNav key={item.label} label={item.label} items={item.dropdown} />
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      'px-3.5 py-2 rounded-lg transition-colors',
                      isActive
                        ? 'text-indigo-600 font-semibold'
                        : 'hover:text-slate-900 hover:bg-slate-50',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark sm:inline-flex"
            >
              Start free trial
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 lg:hidden"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-slate-100 bg-white lg:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-0.5 px-4 py-4">
                {navItems.map((item) =>
                  item.dropdown ? (
                    <div key={item.label}>
                      <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-slate-600 transition hover:bg-slate-50"
                        >
                          <sub.icon size={18} className="text-slate-400" />
                          <div>
                            <p className="text-sm font-medium">{sub.label}</p>
                            <p className="text-xs text-slate-400">{sub.desc}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        [
                          'rounded-lg px-4 py-3 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-brand-soft text-brand'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                        ].join(' ')
                      }
                    >
                      {item.label}
                    </NavLink>
                  )
                )}
                <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
                  <Link
                    to="/contact"
                    className="rounded-xl bg-brand px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    Start free trial
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10 flex-1 pt-16">
        {children}
      </main>

      {/* Footer - dark with Yeldra-style background effects */}
      <footer className="relative z-10 overflow-hidden bg-slate-950">
        {/* Yeldra-style background effects */}
        {/* Central glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
          style={{
            width: '100%',
            height: '100%',
            background:
              'radial-gradient(ellipse 50% 40% at 50% 0%, rgba(99,102,241,0.1), transparent 60%), radial-gradient(ellipse 40% 50% at 70% 80%, rgba(139,92,246,0.06), transparent 50%)',
          }}
        />
        {/* Concentric ring - outer */}
        <div className="pointer-events-none absolute left-[60%] top-[-15%] h-[500px] w-[500px] -translate-x-1/2 rounded-full border border-indigo-500/[0.06]" />
        {/* Concentric ring - inner */}
        <div className="pointer-events-none absolute left-[60%] top-[-15%] h-[340px] w-[340px] -translate-x-1/2 translate-y-[80px] rounded-full border border-violet-500/[0.07]" />
        {/* Glow orb - left */}
        <div
          className="pointer-events-none absolute bottom-[10%] left-[-5%] h-72 w-72 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)' }}
        />
        {/* Glow orb - right */}
        <div
          className="pointer-events-none absolute right-[-5%] top-[20%] h-60 w-60 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)' }}
        />
        {/* Light particles */}
        {[
          { left: '15%', top: '20%', size: 2 },
          { left: '80%', top: '30%', size: 1.5 },
          { left: '45%', top: '70%', size: 2 },
          { left: '70%', top: '85%', size: 1.5 },
          { left: '25%', top: '60%', size: 1.5 },
        ].map((p, i) => (
          <div
            key={i}
            className="pointer-events-none absolute rounded-full bg-white/[0.08]"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          />
        ))}
        {/* Noise texture */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.012]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%270 0 256 256%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%274%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")' }} />

        {/* Top CTA strip - light bg */}
        <div className="relative z-10 overflow-hidden border-b border-slate-200 bg-gradient-to-r from-indigo-50 via-blue-50 to-violet-50">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row lg:px-8">
            <div>
              <p className="text-lg font-semibold text-slate-900">Ready to scale your link building?</p>
              <p className="mt-1 text-sm text-slate-500">Join 2,500+ agencies that trust Dr. Backlink.</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Get Started Free
            </Link>
          </div>
        </div>

        {/* Main footer columns */}
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {/* Brand column */}
            <div className="lg:col-span-2">
              <Link to="/" className="inline-flex items-center">
                <img src="/logo.svg" alt="Dr Backlink" className="h-11 w-auto" />
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
                High-quality, natural editorial placements that strengthen rankings
                and reinforce your brand's credibility across Google and AI-driven search.
              </p>
              {/* Social icons */}
              <div className="mt-6 flex items-center gap-3">
                {[
                  { label: 'Twitter', path: 'M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.32 3.91A12.16 12.16 0 013.16 4.86a4.28 4.28 0 001.32 5.71 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.19 4.28 4.28 0 01-1.93.07 4.29 4.29 0 004 2.98A8.6 8.6 0 012 19.54a12.13 12.13 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0024 5.06a8.5 8.5 0 01-2.54.7z' },
                  { label: 'LinkedIn', path: 'M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 013.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 11-.01-4.13 2.06 2.06 0 01.01 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z' },
                  { label: 'Facebook', path: 'M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.33l-.53 3.49h-2.8v8.44C19.61 23.08 24 18.09 24 12.07z' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-500 transition hover:border-slate-700 hover:text-white"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-sm font-semibold text-white">Services</h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li><Link to="/abc-plus" className="text-slate-400 transition hover:text-white">ABC Plus</Link></li>
                <li><Link to="/guest-posts" className="text-slate-400 transition hover:text-white">Guest Posts</Link></li>
                <li><Link to="/pricing" className="text-slate-400 transition hover:text-white">Pricing</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold text-white">Company</h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li><Link to="/about" className="text-slate-400 transition hover:text-white">About Us</Link></li>
                <li><Link to="/contact" className="text-slate-400 transition hover:text-white">Contact</Link></li>
                <li><Link to="/blog" className="text-slate-400 transition hover:text-white">Blog</Link></li>
                <li><Link to="/list-your-site" className="text-slate-400 transition hover:text-white">List Your Site</Link></li>
                <li><a href="#" className="text-slate-400 transition hover:text-white">Careers</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-sm font-semibold text-white">Resources</h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li><a href="#" className="text-slate-400 transition hover:text-white">Help Center</a></li>
                <li><a href="#" className="text-slate-400 transition hover:text-white">Link Building Guide</a></li>
                <li><a href="#" className="text-slate-400 transition hover:text-white">SEO Glossary</a></li>
                <li><a href="#" className="text-slate-400 transition hover:text-white">Case Studies</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative z-10 border-t border-slate-800">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-slate-500 sm:flex-row lg:px-8">
            <span>&copy; {new Date().getFullYear()} Dr. Backlink. All rights reserved.</span>
            <div className="flex gap-6">
              <a href="#" className="transition hover:text-white">Privacy Policy</a>
              <a href="#" className="transition hover:text-white">Terms of Service</a>
              <a href="#" className="transition hover:text-white">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
