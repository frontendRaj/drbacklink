export function HeroIllustration() {
  return (
    <div className="relative w-full max-w-md scale-110 lg:max-w-lg lg:scale-100 xl:max-w-xl">
      {/* Decorative gradient orbs behind card */}
      <div className="absolute -top-8 -right-8 h-44 w-44 rounded-full bg-pastel-blue/60 blur-3xl" />
      <div className="absolute -bottom-4 -left-4 h-36 w-36 rounded-full bg-pastel-pink/50 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pastel-mint/40 blur-2xl" />

      <div className="relative rounded-2xl border border-white/80 bg-white/95 p-5 shadow-pastel-lg backdrop-blur sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-400" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-emerald-500" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 rounded-xl bg-pastel-blue/80 px-3 py-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-soft">
              <span className="text-xs font-bold text-indigo-600">DR</span>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Avg. Domain Rating</p>
              <p className="text-xl font-bold text-slate-800">57</p>
            </div>
            <span className="ml-auto rounded-full bg-pastel-mint px-2.5 py-0.5 text-xs font-semibold text-emerald-700">+12</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-pastel-violet/80 px-3 py-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-soft">
              <span className="text-xs font-bold text-violet-600">↗</span>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Monthly traffic</p>
              <p className="text-xl font-bold text-slate-800">1.8M</p>
            </div>
            <span className="ml-auto text-xs text-slate-500">Active links</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-pastel-peach/80 px-3 py-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-soft">
              <span className="text-xs font-bold text-amber-600">⏱</span>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Avg. turnaround</p>
              <p className="text-xl font-bold text-slate-800">9 days</p>
            </div>
            <span className="ml-auto text-xs text-slate-500">Order to live</span>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <span className="rounded-lg bg-pastel-mint/80 px-2.5 py-1 text-xs font-medium text-emerald-800">SaaS</span>
          <span className="rounded-lg bg-pastel-indigo/80 px-2.5 py-1 text-xs font-medium text-indigo-800">SEO</span>
          <span className="rounded-lg bg-pastel-pink/80 px-2.5 py-1 text-xs font-medium text-pink-800">B2B</span>
        </div>
      </div>
    </div>
  );
}
