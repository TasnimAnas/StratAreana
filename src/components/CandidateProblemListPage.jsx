export default function CandidateProblemListPage({
  challenges,
  submissions,
  onOpenProblem,
}) {
  return (
    <section className="px-4 pb-16 pt-10 md:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
              Problem Set
            </p>
            <h1 className="font-display text-3xl font-bold text-slate-900">
              Select a challenge to solve
            </h1>
          </div>
          <div className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
            Total Submissions: {submissions.length}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {challenges.map((challenge) => (
            <article key={challenge.id} className="challenge-card">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {challenge.category}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
                {challenge.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                {challenge.description}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs">
                <span className="rounded-full bg-violet-50 px-2 py-1 font-semibold text-violet-700">
                  {challenge.difficulty}
                </span>
                <span className="rounded-full bg-sky-50 px-2 py-1 font-semibold text-sky-700">
                  {challenge.timeLimit} min
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {challenge.keyMetrics.slice(0, 2).map((metric) => (
                  <span
                    key={metric}
                    className="rounded-full border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700"
                  >
                    {metric}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenProblem(challenge.id)}
                className="mt-5 w-full rounded-xl bg-gradient-to-r from-sky-500 to-teal-500 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Solve Problem
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
