import Logo from "./Logo";

export default function CandidateDashboard({
  users,
  activeUserId,
  onUserChange,
  allowUserSwitch = true,
}) {
  const activeUser = users.find((user) => user.id === activeUserId);
  if (!activeUser) return null;

  const skills = Object.entries(activeUser.skills);

  return (
    <section id="dashboard" className="px-4 py-14 md:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-5 lg:grid-cols-[260px_1fr]">
        <aside className="glass-card p-5">
          <div className="flex items-center gap-3">
            <Logo className="h-10 w-10" />
            <div>
              <p className="font-display text-lg font-bold text-slate-900">
                Dashboard
              </p>
              <p className="text-xs text-slate-500">Candidate Workspace</p>
            </div>
          </div>
          {allowUserSwitch ? (
            <>
              <p className="mt-4 text-xs uppercase tracking-wider text-slate-500">
                Switch user view
              </p>
              <div className="mt-2 space-y-2">
                {users.map((user) => (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => onUserChange(user.id)}
                    className={`w-full rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
                      activeUserId === user.id
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {user.name}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-4 rounded-xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">
              Logged in as {activeUser.name}
            </div>
          )}
        </aside>

        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="glass-card p-4">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Verified Score
              </p>
              <p className="mt-1 text-3xl font-bold text-slate-900">
                {activeUser.score}
              </p>
            </div>
            <div className="glass-card p-4">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Percentile
              </p>
              <p className="mt-1 text-3xl font-bold text-emerald-700">
                {activeUser.percentile}%
              </p>
            </div>
            <div className="glass-card p-4">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Badges
              </p>
              <p className="mt-1 text-3xl font-bold text-fuchsia-700">
                {activeUser.badges.length}
              </p>
            </div>
            <div className="glass-card p-4">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Target Role
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {activeUser.targetRole}
              </p>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <article className="glass-card p-5">
              <h3 className="font-display text-xl font-semibold text-slate-900">
                Skill Analytics
              </h3>
              <div className="mt-4 space-y-3">
                {skills.map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="text-slate-600">{label}</span>
                      <span className="font-semibold text-slate-900">
                        {value}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        style={{ width: `${value}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="glass-card p-5">
              <h3 className="font-display text-xl font-semibold text-slate-900">
                Challenge History
              </h3>
              <div className="mt-3 space-y-3">
                {activeUser.challengeHistory.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-3"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-slate-800">
                        {item.title}
                      </p>
                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">
                      Score: {item.score}/100
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <article className="glass-card p-5">
            <h3 className="font-display text-xl font-semibold text-slate-900">
              Earned Badges
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeUser.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-violet-50 px-3 py-1 text-sm font-semibold text-violet-700"
                >
                  {badge}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
