export default function FeaturedChallenges({
  challenges,
  onSelectChallenge,
  activeChallengeId,
}) {
  return (
    <section id="challenges" className="px-4 py-14 md:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">
              Featured Challenges
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900">
              Train on high-stakes business scenarios
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Complete timed strategic cases and submit decision memos that are
            scored against recruiter-relevant rubrics.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {challenges.map((challenge) => {
            const isActive = activeChallengeId === challenge.id;
            return (
              <article
                key={challenge.id}
                className={`challenge-card ${isActive ? "ring-2 ring-sky-400" : ""}`}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {challenge.category}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
                  {challenge.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {challenge.description}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{challenge.difficulty}</span>
                  <span>{challenge.timeLimit} min</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectChallenge(challenge.id)}
                  className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  {isActive ? "Selected" : "Open Workspace"}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
