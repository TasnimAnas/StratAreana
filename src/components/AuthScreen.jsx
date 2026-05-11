import { useMemo, useState } from "react";
import Logo from "./Logo";

export default function AuthScreen({ users, recruiters, onLogin }) {
  const [role, setRole] = useState("candidate");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [candidateId, setCandidateId] = useState(users[0]?.id ?? "");
  const [recruiterId, setRecruiterId] = useState(recruiters[0]?.id ?? "");

  const roleOptions = useMemo(() => {
    return role === "candidate" ? users : recruiters;
  }, [role, users, recruiters]);

  const selectedId = role === "candidate" ? candidateId : recruiterId;

  const handleSubmit = (event) => {
    event.preventDefault();
    const selectedProfile = roleOptions.find((item) => item.id === selectedId);
    onLogin({
      role,
      accountId: selectedId,
      name: name.trim() || selectedProfile?.name || "User",
      email: email.trim(),
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-14 md:px-8">
      <div className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/60 bg-white/75 shadow-2xl backdrop-blur-xl">
        <div className="grid lg:grid-cols-[1fr_1.05fr]">
          <aside className="relative overflow-hidden bg-slate-900 p-8 text-white">
            <div className="absolute inset-0 opacity-80" aria-hidden="true">
              <div className="h-full w-full bg-[radial-gradient(circle_at_15%_20%,rgba(56,189,248,0.34),transparent_36%),radial-gradient(circle_at_88%_8%,rgba(236,72,153,0.34),transparent_34%),radial-gradient(circle_at_70%_78%,rgba(16,185,129,0.28),transparent_38%)]" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <Logo className="h-12 w-12" />
                <div>
                  <p className="font-display text-2xl font-bold">StratArena</p>
                  <p className="text-xs text-sky-200">
                    AI-era business skill operating system
                  </p>
                </div>
              </div>
              <h1 className="mt-8 font-display text-4xl leading-tight">
                Prove. Improve. Get Recognized.
              </h1>
              <p className="mt-4 text-sm text-slate-200">
                Log in to access your role-specific workspace for challenges,
                profiles, and verified talent insights.
              </p>
            </div>
          </aside>

          <main className="p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Login
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Choose your access mode to continue.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setRole("candidate")}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                    role === "candidate"
                      ? "border-sky-400 bg-sky-50 text-sky-700"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  Candidate / Student
                </button>
                <button
                  type="button"
                  onClick={() => setRole("recruiter")}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                    role === "recruiter"
                      ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  Recruiter
                </button>
              </div>

              <label className="form-field">
                Name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name (optional for demo)"
                />
              </label>

              <label className="form-field">
                Email
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com (optional for demo)"
                />
              </label>

              {role === "candidate" ? (
                <label className="form-field">
                  Candidate Account
                  <select
                    value={candidateId}
                    onChange={(e) => setCandidateId(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2"
                  >
                    {users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name} - {user.targetRole}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <label className="form-field">
                  Recruiter Account
                  <select
                    value={recruiterId}
                    onChange={(e) => setRecruiterId(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2"
                  >
                    {recruiters.map((recruiter) => (
                      <option key={recruiter.id} value={recruiter.id}>
                        {recruiter.name} - {recruiter.organization}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-sky-500 via-teal-500 to-fuchsia-500 px-5 py-3 font-semibold text-white shadow-[0_16px_44px_rgba(56,189,248,0.35)] transition hover:scale-[1.01]"
              >
                Continue to{" "}
                {role === "candidate"
                  ? "Candidate Workspace"
                  : "Recruiter Workspace"}
              </button>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
}
