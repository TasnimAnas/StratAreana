export default function HeroSection({ featuredChallenge }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-20 pt-14 md:px-8"
    >
      <div className="aurora-bg pointer-events-none" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <p className="inline-flex rounded-full border border-sky-200 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sky-700 backdrop-blur">
            Premium AI-era business skill operating system
          </p>
          <h1 className="mt-5 font-display text-4xl leading-tight text-slate-900 md:text-6xl">
            Prove. Improve. Get Recognized.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600">
            Solve real business challenges, receive verified scores, and build a
            profile recruiters can trust.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#workspace"
              className="rounded-full bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500 px-6 py-3 font-semibold text-white shadow-[0_18px_50px_rgba(14,116,144,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_56px_rgba(236,72,153,0.34)]"
            >
              Start Challenge
            </a>
            <a
              href="#dashboard"
              className="rounded-full border border-fuchsia-300 bg-white px-6 py-3 font-semibold text-fuchsia-700 shadow-sm transition hover:border-fuchsia-400 hover:bg-fuchsia-50"
            >
              View Candidate Dashboard
            </a>
          </div>
          <div className="mt-8 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
            <div className="glass-card p-4">
              <p className="text-xs uppercase tracking-wider text-sky-700">
                Live Score
              </p>
              <p className="mt-1 text-3xl font-bold text-slate-900">82/100</p>
            </div>
            <div className="glass-card p-4">
              <p className="text-xs uppercase tracking-wider text-emerald-700">
                Current Rank
              </p>
              <p className="mt-1 text-3xl font-bold text-slate-900">#12</p>
            </div>
            <div className="glass-card p-4">
              <p className="text-xs uppercase tracking-wider text-violet-700">
                Badges Earned
              </p>
              <p className="mt-1 text-3xl font-bold text-slate-900">7</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="dashboard-preview">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-slate-900">
                Live Skill Graph
              </h3>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                Verified
              </span>
            </div>
            <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-sky-500 to-emerald-500" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-sky-50 p-4">
                <p className="text-xs text-slate-500">Strategic Depth</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">88%</p>
              </div>
              <div className="rounded-2xl bg-orange-50 p-4">
                <p className="text-xs text-slate-500">Pricing Rigor</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">79%</p>
              </div>
              <div className="rounded-2xl bg-fuchsia-50 p-4">
                <p className="text-xs text-slate-500">Recruiter Views</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">246</p>
              </div>
              <div className="rounded-2xl bg-violet-50 p-4">
                <p className="text-xs text-slate-500">Recent Badge</p>
                <p className="mt-1 text-sm font-bold text-violet-700">
                  Decision Precision
                </p>
              </div>
            </div>
            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Recent Challenge
              </p>
              <p className="mt-1 font-semibold text-slate-900">
                {featuredChallenge.title}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {featuredChallenge.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
