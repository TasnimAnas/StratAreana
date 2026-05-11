export default function CandidateProblemPage({
  challenges,
  activeChallengeId,
  onSelectChallenge,
  onBackToProblems,
  memoText,
  onMemoChange,
  onSubmitMemo,
  isSubmitting,
  result,
  timerText,
}) {
  const activeChallenge =
    challenges.find((challenge) => challenge.id === activeChallengeId) ??
    challenges[0];

  return (
    <section id="problem" className="px-4 pb-10 pt-8 md:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
              Candidate Problem Workspace
            </p>
            <h1 className="font-display text-3xl font-bold text-slate-900">
              {activeChallenge.title}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToProblems}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Back to Problems
            </button>
            <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-sm font-semibold text-orange-700">
              Time Left: {timerText}
            </span>
            <select
              value={activeChallengeId}
              onChange={(event) => onSelectChallenge(event.target.value)}
              disabled={isSubmitting}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              {challenges.map((challenge) => (
                <option key={challenge.id} value={challenge.id}>
                  {challenge.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.06fr_0.94fr]">
          <article className="problem-pane">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <p className="text-sm font-semibold text-slate-700">
                Problem Statement
              </p>
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-slate-100 px-2 py-1 font-semibold text-slate-600">
                  {activeChallenge.category}
                </span>
                <span className="rounded-full bg-violet-50 px-2 py-1 font-semibold text-violet-700">
                  {activeChallenge.difficulty}
                </span>
                <span className="rounded-full bg-sky-50 px-2 py-1 font-semibold text-sky-700">
                  {activeChallenge.timeLimit} min
                </span>
              </div>
            </div>

            <p className="text-sm leading-7 text-slate-700">
              {activeChallenge.description}
            </p>

            <div className="mt-5 rounded-2xl bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Success Metrics
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeChallenge.keyMetrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-emerald-50 p-4">
              <p className="text-xs uppercase tracking-wider text-emerald-700">
                Submission Guidelines
              </p>
              <ul className="mt-2 space-y-1 text-sm text-emerald-900">
                <li>1. State assumptions clearly and keep them testable.</li>
                <li>
                  2. Provide one primary recommendation and two alternatives.
                </li>
                <li>3. Quantify expected impact and major risks.</li>
              </ul>
            </div>
          </article>

          <div className="space-y-4">
            <article className="problem-pane">
              <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3">
                <p className="text-sm font-semibold text-slate-700">
                  Decision Memo Editor
                </p>
                <span className="text-xs text-slate-500">
                  Markdown supported
                </span>
              </div>
              <textarea
                value={memoText}
                onChange={(event) => onMemoChange(event.target.value)}
                rows={14}
                disabled={isSubmitting}
                className="memo-editor"
                placeholder="Write your decision memo here..."
              />
              <button
                type="button"
                onClick={onSubmitMemo}
                disabled={isSubmitting}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-teal-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_35px_rgba(14,165,233,0.3)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting && (
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/50 border-t-white" />
                )}
                {isSubmitting ? "Evaluating Memo..." : "Submit Memo"}
              </button>
            </article>

            <article className="problem-pane">
              <p className="text-sm font-semibold text-slate-700">
                Latest Evaluation
              </p>
              {isSubmitting ? (
                <div className="mt-3 rounded-xl border border-sky-100 bg-sky-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                    Review In Progress
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-700">
                    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-sky-300 border-t-sky-700" />
                    Running rubric checks, consistency scoring, and impact
                    review...
                  </div>
                </div>
              ) : !result ? (
                <p className="mt-2 text-sm text-slate-600">
                  Submit to view score, strengths, and improvement hints.
                </p>
              ) : (
                <div className="mt-3 space-y-3 text-sm">
                  <div className="rounded-xl bg-emerald-50 p-3">
                    <p className="text-xs uppercase tracking-wider text-emerald-700">
                      Score
                    </p>
                    <p className="text-2xl font-bold text-slate-900">
                      {result.score}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">
                      Strengths
                    </p>
                    <ul className="mt-1 space-y-1 text-slate-700">
                      {result.strengths.map((item) => (
                        <li
                          key={item}
                          className="rounded-lg bg-sky-50 px-2 py-1"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">
                      Improvements
                    </p>
                    <ul className="mt-1 space-y-1 text-slate-700">
                      {result.improvements.map((item) => (
                        <li
                          key={item}
                          className="rounded-lg bg-orange-50 px-2 py-1"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 font-semibold text-violet-700">
                    Earned Badge: {result.badge}
                  </p>
                </div>
              )}
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
