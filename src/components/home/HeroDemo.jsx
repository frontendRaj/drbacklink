import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Link2, Package, ArrowRight } from 'lucide-react';

const tabs = [
  { id: 'guest', label: 'Guest post', icon: FileText },
  { id: 'insertion', label: 'Link insertion', icon: Link2 },
  { id: 'abc', label: 'ABC Plus', icon: Package },
];

const previewPublisher = {
  site: 'saasweekly.io',
  title: 'How we scaled our SaaS signup flow',
  dr: 68,
  traffic: '120k',
  price: 320,
};

export function HeroDemo() {
  const [activeTab, setActiveTab] = useState('guest');
  const [inputValue, setInputValue] = useState('');

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-pastel-lg sm:p-8">
        {/* Tabs - Replug style */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                activeTab === id
                  ? 'bg-brand text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-[1fr,minmax(0,280px)]">
          {/* Left: form */}
          <div>
            <label className="block text-sm font-medium text-slate-700">
              {activeTab === 'guest' && 'Find vetted publishers by niche or URL'}
              {activeTab === 'insertion' && 'Paste your target page URL'}
              {activeTab === 'abc' && 'Describe your campaign or niche'}
            </label>
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  activeTab === 'guest'
                    ? 'e.g. SaaS, marketing, fintech'
                    : activeTab === 'insertion'
                      ? 'https://example.com/article'
                      : 'e.g. B2B SaaS, 50+ DR'
                }
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 placeholder-slate-400 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
              <Link
                to="/marketplace"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-5 py-3 font-semibold text-white transition hover:opacity-95"
              >
                Get your plan
                <ArrowRight size={18} />
              </Link>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              No credit card required
            </p>
          </div>

          {/* Right: preview card with image - Replug "short link preview" style */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-500">
              Publisher preview
            </p>
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
              <img
                src="/images/publisher-preview.svg"
                alt=""
                className="h-28 w-full object-cover object-top sm:h-32"
              />
              <div className="p-3">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {previewPublisher.site}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                  {previewPublisher.title}
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  <span className="rounded bg-pastel-mint px-2 py-0.5 font-medium text-emerald-700">
                    DR {previewPublisher.dr}
                  </span>
                  <span className="rounded bg-pastel-blue/80 px-2 py-0.5 font-medium text-blue-700">
                    {previewPublisher.traffic} traffic
                  </span>
                  <span className="font-semibold text-slate-700">
                    ${previewPublisher.price}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
