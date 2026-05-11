export default function SkillProfile({ user }) {
  if (!user) return null;
  const skills = Object.entries(user.skills);

  return (
    <section id="profile" className="px-4 py-14 md:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <h2 className="font-display text-3xl font-bold text-slate-900">
          Verified Skill Profile
        </h2>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <article className="glass-card p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-xl font-bold text-white">
                {user.avatar}
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-slate-900">
                  {user.name}
                </p>
                <p className="text-sm text-slate-600">
                  {user.currentRole} • {user.organization}
                </p>
                <p className="text-sm font-semibold text-sky-700">
                  Target Role: {user.targetRole}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-sky-50 p-3">
                <p className="text-xs text-slate-500">Verified Score</p>
                <p className="text-2xl font-bold text-slate-900">
                  {user.score}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3">
                <p className="text-xs text-slate-500">Percentile</p>
                <p className="text-2xl font-bold text-slate-900">
                  {user.percentile}%
                </p>
              </div>
              <div className="rounded-xl bg-fuchsia-50 p-3">
                <p className="text-xs text-slate-500">Badges</p>
                <p className="text-2xl font-bold text-slate-900">
                  {user.badges.length}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Decision Memo Preview
              </p>
              <p className="mt-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                {user.memoPreview}
              </p>
            </div>
          </article>

          <article className="glass-card p-6">
            <h3 className="font-display text-xl font-semibold text-slate-900">
              Skill Breakdown
            </h3>
            <div className="mt-4 space-y-3">
              {skills.map(([skill, value]) => (
                <div key={skill}>
                  <div className="mb-1 flex justify-between text-sm text-slate-600">
                    <span>{skill}</span>
                    <span className="font-semibold text-slate-900">
                      {value}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div
                      style={{ width: `${value}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 via-sky-500 to-emerald-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Challenge History
              </p>
              <div className="mt-3 space-y-2">
                {user.challengeHistory.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                  >
                    <span className="font-medium text-slate-700">
                      {item.title}
                    </span>
                    <span className="font-semibold text-slate-900">
                      {item.score}/100
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
