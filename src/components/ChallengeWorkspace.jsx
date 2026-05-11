export default function ChallengeWorkspace({
  challenge,
  timerText,
  memo,
  onMemoChange,
  onSubmitMemo,
  result,
}) {
  return (
    <section id="workspace" className="px-4 py-14 md:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="workspace-card">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Active Challenge Workspace
            </h2>
            <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-sm font-semibold text-orange-700">
              Time Left: {timerText}
            </span>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Challenge Prompt
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
              {challenge.title}
            </h3>
            <p className="mt-2 text-sm text-slate-700">
              {challenge.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {challenge.keyMetrics.map((metric) => (
                <span
                  key={metric}
                  className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-sky-700 shadow-sm"
                >
                  {metric}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-4">
            <label className="memo-field">
              <span>Assumptions</span>
              <textarea
                value={memo.assumptions}
                onChange={(e) => onMemoChange("assumptions", e.target.value)}
                rows={3}
                placeholder="Document baseline assumptions and constraints"
              />
            </label>
            <label className="memo-field">
              <span>Recommendation</span>
              <textarea
                value={memo.recommendation}
                onChange={(e) => onMemoChange("recommendation", e.target.value)}
                rows={3}
                placeholder="State your decision and strategic rationale"
              />
            </label>
            <label className="memo-field">
              <span>Trade-offs</span>
              <textarea
                value={memo.tradeoffs}
                onChange={(e) => onMemoChange("tradeoffs", e.target.value)}
                rows={3}
                placeholder="List alternatives considered and why they were rejected"
              />
            </label>
            <label className="memo-field">
              <span>Expected Business Impact</span>
              <textarea
                value={memo.impact}
                onChange={(e) => onMemoChange("impact", e.target.value)}
                rows={3}
                placeholder="Forecast impact on growth, retention, and profitability"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={onSubmitMemo}
            className="mt-5 rounded-2xl bg-gradient-to-r from-emerald-500 via-sky-500 to-fuchsia-500 px-5 py-3 font-semibold text-white shadow-[0_16px_42px_rgba(14,165,233,0.34)] transition hover:-translate-y-0.5"
          >
            Submit Memo
          </button>
        </div>

        <aside className="workspace-card">
          <h3 className="font-display text-xl font-semibold text-slate-900">
            Simulated Verified Review
          </h3>
          {!result ? (
            <p className="mt-4 text-sm text-slate-600">
              Submit your memo to generate a simulated scorecard with strengths,
              areas for improvement, and a badge.
            </p>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl bg-emerald-50 p-4">
                <p className="text-xs uppercase tracking-wider text-emerald-700">
                  Score
                </p>
                <p className="text-4xl font-bold text-slate-900">
                  {result.score}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Strengths
                </p>
                <ul className="mt-2 space-y-2 text-sm text-slate-700">
                  {result.strengths.map((item) => (
                    <li key={item} className="rounded-xl bg-sky-50 px-3 py-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Improvements
                </p>
                <ul className="mt-2 space-y-2 text-sm text-slate-700">
                  {result.improvements.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl bg-orange-50 px-3 py-2"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="rounded-2xl border border-violet-200 bg-violet-50 px-3 py-2 text-sm font-semibold text-violet-700">
                Earned Badge: {result.badge}
              </p>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
