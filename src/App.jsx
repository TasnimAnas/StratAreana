import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import AuthScreen from "./components/AuthScreen";
import CandidateProblemPage from "./components/CandidateProblemPage";
import CandidateProblemListPage from "./components/CandidateProblemListPage";
import CandidateSubmissionsPage from "./components/CandidateSubmissionsPage";
import CandidateDashboard from "./components/CandidateDashboard";
import SkillProfile from "./components/SkillProfile";
import Leaderboard from "./components/Leaderboard";
import RecruiterView from "./components/RecruiterView";
import users from "./data/users.json";
import challenges from "./data/challenges.json";
import leaderboardRows from "./data/leaderboard.json";
import recruiters from "./data/recruiters.json";

const initialMemo =
  "## Recommendation\n\n## Assumptions\n\n## Trade-offs\n\n## Expected Business Impact\n";

const SESSION_STORAGE_KEY = "stratarena_session_v1";

const candidateNavItems = [
  { id: "dashboard", label: "Dashboard" },
  { id: "problems", label: "Problems" },
  { id: "solve", label: "Solve" },
  { id: "submissions", label: "Submissions" },
];

const candidateDashboardNavItems = [
  { id: "dashboard", label: "Dashboard" },
  { id: "profile", label: "Profile" },
  { id: "leaderboard", label: "Leaderboard" },
];

const recruiterNavItems = [
  { id: "home", label: "Home" },
  { id: "dashboard", label: "Talent Dashboard" },
  { id: "leaderboard", label: "Leaderboard" },
  { id: "profile", label: "Candidate Profiles" },
];

function formatTimer(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function App() {
  const [session, setSession] = useState(null);
  const [activeUserId, setActiveUserId] = useState(users[0]?.id ?? "");
  const [activeChallengeId, setActiveChallengeId] = useState(
    challenges[0]?.id ?? "",
  );
  const [recruiterSelectedUserId, setRecruiterSelectedUserId] = useState(
    users[0]?.id ?? "",
  );
  const [candidatePage, setCandidatePage] = useState("dashboard");
  const [memo, setMemo] = useState(initialMemo);
  const [result, setResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissions, setSubmissions] = useState([]);

  const activeUser = useMemo(
    () => users.find((user) => user.id === activeUserId) ?? users[0],
    [activeUserId],
  );

  const activeChallenge = useMemo(
    () =>
      challenges.find((challenge) => challenge.id === activeChallengeId) ??
      challenges[0],
    [activeChallengeId],
  );

  const [secondsLeft, setSecondsLeft] = useState(
    (activeChallenge?.timeLimit ?? 60) * 60,
  );

  const activeRecruiter = useMemo(() => {
    if (!session || session.role !== "recruiter") return null;
    return (
      recruiters.find((recruiter) => recruiter.id === session.accountId) ??
      recruiters[0]
    );
  }, [session]);

  useEffect(() => {
    const storedSession = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!storedSession) return;

    try {
      const parsed = JSON.parse(storedSession);
      if (parsed?.role && parsed?.accountId) {
        setSession(parsed);
        if (parsed.role === "candidate") {
          setActiveUserId(parsed.accountId);
        }
      }
    } catch {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    if (!session) return;
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  }, [session]);

  useEffect(() => {
    setSecondsLeft((activeChallenge?.timeLimit ?? 60) * 60);
  }, [activeChallenge]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSecondsLeft((value) => (value > 0 ? value - 1 : 0));
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  const handleMemoChange = (value) => {
    setMemo(value);
  };

  const handleSubmitMemo = () => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setResult(null);

    const evaluation = {
      score: "82/100",
      strengths: [
        "Strong market sizing logic tied to channel constraints",
        "Clear recommendation hierarchy with practical sequencing",
      ],
      improvements: [
        "Quantify downside risks under lower conversion assumptions",
        "Strengthen contingency triggers for pricing response",
      ],
      badge: "Decision Precision",
    };

    setTimeout(() => {
      setResult(evaluation);
      setSubmissions((prev) => [
        {
          id: `${Date.now()}`,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          challengeTitle: activeChallenge.title,
          score: evaluation.score,
          status: "Verified",
        },
        ...prev,
      ]);
      setIsSubmitting(false);
    }, 1500);
  };

  const handleLogin = (nextSession) => {
    setSession(nextSession);
    if (nextSession.role === "candidate") {
      setActiveUserId(nextSession.accountId);
      setRecruiterSelectedUserId(nextSession.accountId);
      setCandidatePage("dashboard");
    }
  };

  const handleLogout = () => {
    setSession(null);
    localStorage.removeItem(SESSION_STORAGE_KEY);
  };

  if (!session) {
    return (
      <AuthScreen users={users} recruiters={recruiters} onLogin={handleLogin} />
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar
        navItems={
          session.role === "candidate" ? candidateNavItems : recruiterNavItems
        }
        activeNavId={session.role === "candidate" ? candidatePage : undefined}
        onNavItemClick={
          session.role === "candidate"
            ? (id) => {
                setCandidatePage(id);
              }
            : undefined
        }
        subtitle={
          session.role === "candidate"
            ? "Candidate Workspace"
            : "Recruiter Workspace"
        }
        ctaLabel="Logout"
        onCtaClick={handleLogout}
      />

      {session.role === "candidate" ? (
        <main>
          {candidatePage === "dashboard" && (
            <>
              <section id="home" className="px-4 pb-6 pt-10 md:px-8">
                <div className="mx-auto flex w-full max-w-7xl flex-wrap gap-2 rounded-2xl border border-white/60 bg-white/70 p-3 shadow-lg backdrop-blur-xl">
                  {candidateDashboardNavItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="rounded-xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </section>

              <CandidateDashboard
                users={users}
                activeUserId={activeUserId}
                onUserChange={setActiveUserId}
                allowUserSwitch={false}
              />

              <SkillProfile user={activeUser} />

              <Leaderboard
                users={users}
                leaderboardRows={leaderboardRows}
                activeUserId={activeUserId}
              />
            </>
          )}

          {candidatePage === "problems" && (
            <CandidateProblemListPage
              challenges={challenges}
              submissions={submissions}
              onOpenProblem={(challengeId) => {
                setActiveChallengeId(challengeId);
                setCandidatePage("solve");
              }}
            />
          )}

          {candidatePage === "solve" && (
            <CandidateProblemPage
              challenges={challenges}
              onSelectChallenge={setActiveChallengeId}
              activeChallengeId={activeChallengeId}
              onBackToProblems={() => setCandidatePage("problems")}
              memoText={memo}
              onMemoChange={handleMemoChange}
              onSubmitMemo={handleSubmitMemo}
              isSubmitting={isSubmitting}
              result={result}
              timerText={formatTimer(secondsLeft)}
            />
          )}

          {candidatePage === "submissions" && (
            <CandidateSubmissionsPage submissions={submissions} />
          )}
        </main>
      ) : (
        <main>
          <section id="home" className="px-4 pb-10 pt-14 md:px-8">
            <div className="mx-auto w-full max-w-7xl rounded-3xl border border-white/60 bg-white/75 p-6 shadow-xl backdrop-blur-xl md:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
                Recruiter Console
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold text-slate-900">
                Talent Discovery Dashboard
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-600">
                Logged in as {activeRecruiter?.name}. Filter candidates, compare
                verified scores, and shortlist high-signal business talent.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeRecruiter?.focusTags?.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <RecruiterView users={users} sectionId="dashboard" />

          <Leaderboard
            users={users}
            leaderboardRows={leaderboardRows}
            activeUserId={recruiterSelectedUserId}
          />

          <div className="px-4 pb-20 pt-8 md:px-8">
            <div className="mx-auto mb-4 flex w-full max-w-7xl items-center justify-between gap-3 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-lg backdrop-blur-xl">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Candidate Profile Preview
                </p>
                <p className="font-semibold text-slate-900">
                  Select a candidate profile
                </p>
              </div>
              <select
                value={recruiterSelectedUserId}
                onChange={(event) =>
                  setRecruiterSelectedUserId(event.target.value)
                }
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name} - {user.targetRole}
                  </option>
                ))}
              </select>
            </div>

            <SkillProfile
              user={users.find((user) => user.id === recruiterSelectedUserId)}
            />
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
