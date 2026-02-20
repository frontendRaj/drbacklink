import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Dino Gomez',
    role: 'CEO',
    company: 'Dynamic 365',
    quote:
      "The best real outreach service I've found. The quality shines through with these outreach links. Traffic and authority verified — exactly what our clients need.",
    avatar: '/images/avatars/avatar-1.svg',
    initials: 'DG',
    rating: 5,
  },
  {
    name: 'Ryan Stewart',
    role: 'Founder',
    company: 'Webris',
    quote:
      "A perfect solution for anyone needing to scale up their outreach. These are quality guest posts on real sites that I'm actually proud to show my clients.",
    avatar: '/images/avatars/avatar-2.svg',
    initials: 'RS',
    rating: 5,
  },
  {
    name: 'Amelia Chen',
    role: 'Head of SEO',
    company: 'B2B SaaS Co.',
    quote:
      'Dr. Backlink feels like the premium link building platform we always wanted. Our team finally has a single source of truth for vetted publishers.',
    avatar: '/images/avatars/avatar-3.svg',
    initials: 'AC',
    rating: 5,
  },
  {
    name: 'Ravi Patel',
    role: 'Agency Founder',
    company: 'Rank Digital',
    quote:
      'The marketplace filters mimic how we already think about DR, traffic, and niche. My team moves 2–3x faster than spreadsheets and DMs.',
    avatar: '/images/avatars/avatar-4.svg',
    initials: 'RP',
    rating: 5,
  },
];

function Avatar({ src, initials }) {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        className="h-14 w-14 shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-600">
      {initials}
    </div>
  );
}

export function TestimonialsSlider() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  const t = TESTIMONIALS[current];

  return (
    <div className="relative">
      {/* Main testimonial card */}
      <div className="mx-auto max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-slate-200/80 bg-white px-8 py-10 shadow-soft sm:px-12 sm:py-12"
          >
            {/* Quote icon */}
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50">
              <Quote size={24} className="text-indigo-500" />
            </div>

            {/* Quote text */}
            <blockquote className="text-xl font-medium leading-relaxed text-slate-800 sm:text-2xl">
              &ldquo;{t.quote}&rdquo;
            </blockquote>

            {/* Stars */}
            <div className="mt-6 flex items-center gap-1">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Author info */}
            <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-5">
              <Avatar src={t.avatar} initials={t.initials} />
              <div>
                <p className="text-base font-semibold text-slate-900">{t.name}</p>
                <p className="text-sm text-slate-500">
                  {t.role}, <span className="font-medium text-indigo-600">{t.company}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation arrows */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-soft transition hover:border-slate-300 hover:bg-slate-50"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2 px-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${
                i === current
                  ? 'w-6 bg-brand'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-soft transition hover:border-slate-300 hover:bg-slate-50"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
