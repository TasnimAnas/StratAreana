export default function Leaderboard({ users, leaderboardRows, activeUserId }) {
  const userMap = Object.fromEntries(users.map((user) => [user.id, user]));

  return (
    <section id="leaderboard" className="px-4 py-14 md:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
              Live Leaderboard
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900">
              Benchmark your performance
            </h2>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/50 bg-white/70 shadow-xl backdrop-blur-xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-xs uppercase tracking-wider text-white">
              <tr>
                <th className="px-4 py-3">Rank</th>
                <th className="px-4 py-3">Candidate</th>
                <th className="px-4 py-3">Score</th>
                <th className="px-4 py-3">Streak</th>
              </tr>
            </thead>
            <tbody>
              {leaderboardRows.map((entry) => {
                const user = userMap[entry.userId];
                const isCurrent = entry.userId === activeUserId;
                return (
                  <tr
                    key={entry.userId}
                    className={
                      isCurrent
                        ? "bg-fuchsia-50"
                        : "odd:bg-white even:bg-slate-50"
                    }
                  >
                    <td className="px-4 py-3 font-bold text-slate-900">
                      #{entry.rank}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold text-white">
                          {user.avatar}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">
                            {user.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {user.targetRole}
                          </p>
                        </div>
                        {isCurrent && (
                          <span className="ml-2 rounded-full bg-fuchsia-100 px-2 py-1 text-xs font-semibold text-fuchsia-700">
                            You
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {entry.score}
                    </td>
                    <td className="px-4 py-3 text-emerald-700">
                      {entry.streak} days
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
