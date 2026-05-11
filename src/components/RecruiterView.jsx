import { useMemo, useState } from "react";

const allTags = [
  "Growth Strategy",
  "Pricing",
  "Market Entry",
  "Analytics",
  "Product",
];

export default function RecruiterView({ users, sectionId = "recruiters" }) {
  const [selectedTag, setSelectedTag] = useState("All");
  const [minScore, setMinScore] = useState(75);
  const [shortlist, setShortlist] = useState([]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesScore = user.score >= minScore;
      const matchesTag =
        selectedTag === "All" ||
        Object.keys(user.skills).some((skill) =>
          skill.toLowerCase().includes(selectedTag.toLowerCase()),
        ) ||
        user.badges.some((badge) =>
          badge.toLowerCase().includes(selectedTag.toLowerCase()),
        );
      return matchesScore && matchesTag;
    });
  }, [users, selectedTag, minScore]);

  const toggleShortlist = (userId) => {
    setShortlist((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  };

  return (
    <section id={sectionId} className="px-4 py-14 md:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-700">
              Recruiter View
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900">
              Discover verified business talent
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            Shortlist updates in real time for demo workflows.
          </p>
        </div>

        <div className="mb-5 grid gap-4 rounded-3xl border border-white/50 bg-white/70 p-4 shadow-xl backdrop-blur-xl md:grid-cols-3">
          <label className="text-sm font-semibold text-slate-700">
            Skill Tag
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="All">All</option>
              {allTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-semibold text-slate-700">
            Minimum Score: {minScore}
            <input
              type="range"
              min="70"
              max="90"
              value={minScore}
              onChange={(e) => setMinScore(Number(e.target.value))}
              className="mt-3 w-full accent-sky-600"
            />
          </label>

          <div>
            <p className="text-sm font-semibold text-slate-700">
              Selected Tags
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {filteredUsers.map((user) => {
            const isShortlisted = shortlist.includes(user.id);
            return (
              <article key={user.id} className="glass-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl font-bold text-slate-900">
                      {user.name}
                    </p>
                    <p className="text-sm text-slate-600">{user.targetRole}</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                    Score {user.score}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {user.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <p className="mt-4 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
                  {user.memoPreview}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-500">
                    Score comparison: +{user.percentile - 70}% vs baseline
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleShortlist(user.id)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      isShortlisted
                        ? "bg-emerald-500 text-white hover:bg-emerald-600"
                        : "bg-slate-900 text-white hover:bg-slate-800"
                    }`}
                  >
                    {isShortlisted ? "Shortlisted" : "Shortlist"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
