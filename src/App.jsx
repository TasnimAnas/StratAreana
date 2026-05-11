import { useEffect, useMemo, useState } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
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

function getRandomScore() {
  return Math.floor(Math.random() * 51) + 45;
}

function CandidateSolveRoute({
  challenges,
  activeChallengeId,
  setActiveChallengeId,
  memo,
  onMemoChange,
  onSubmitMemo,
  isSubmitting,
  result,
  timerText,
}) {
  const { challengeId } = useParams();
  const navigate = useNavigate();

  const challengeExists = challenges.some(
    (challenge) => challenge.id === challengeId,
  );

  useEffect(() => {
    if (!challengeExists) {
      navigate("/candidate/problems", { replace: true });
      return;
    }

    if (challengeId !== activeChallengeId) {
      setActiveChallengeId(challengeId);
    }
  }, [
    activeChallengeId,
    challengeExists,
    challengeId,
    navigate,
    setActiveChallengeId,
  ]);

  if (!challengeExists) return null;

  return (
    <CandidateProblemPage
      challenges={challenges}
      onSelectChallenge={(nextId) => navigate(`/candidate/problems/${nextId}`)}
      activeChallengeId={challengeId}
      onBackToProblems={() => navigate("/candidate/problems")}
      memoText={memo}
      onMemoChange={onMemoChange}
      onSubmitMemo={onSubmitMemo}
      isSubmitting={isSubmitting}
      result={result}
      timerText={timerText}
    />
  );
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [session, setSession] = useState(null);
  const [activeUserId, setActiveUserId] = useState(users[0]?.id ?? "");
  const [activeChallengeId, setActiveChallengeId] = useState(
    challenges[0]?.id ?? "",
  );
  const [recruiterSelectedUserId, setRecruiterSelectedUserId] = useState(
    users[0]?.id ?? "",
  );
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

  const activeCandidateNavId = useMemo(() => {
    if (location.pathname.startsWith("/candidate/problems/")) return "solve";
    if (location.pathname === "/candidate/problems") return "problems";
    if (location.pathname === "/candidate/submissions") return "submissions";
    return "dashboard";
  }, [location.pathname]);

  const isCandidateSolveRoute =
    session?.role === "candidate" &&
    location.pathname.startsWith("/candidate/problems/");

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
    if (!isCandidateSolveRoute) return;
    setSecondsLeft((activeChallenge?.timeLimit ?? 60) * 60);
  }, [activeChallenge, isCandidateSolveRoute]);

  useEffect(() => {
    if (!isCandidateSolveRoute) return;

    const intervalId = setInterval(() => {
      setSecondsLeft((value) => (value > 0 ? value - 1 : 0));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isCandidateSolveRoute]);

  const handleMemoChange = (value) => {
    setMemo(value);
  };

  const handleSubmitMemo = () => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setResult(null);

    const score = getRandomScore();

    const evaluation = {
      score: `${score}/100`,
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
      navigate("/candidate/dashboard", { replace: true });
      return;
    }
    navigate("/recruiter/dashboard", { replace: true });
  };

  const handleLogout = () => {
    setSession(null);
    localStorage.removeItem(SESSION_STORAGE_KEY);
    navigate("/login", { replace: true });
  };

  const handleCandidateNavClick = (id) => {
    if (id === "dashboard") {
      navigate("/candidate/dashboard");
      return;
    }
    if (id === "problems") {
      navigate("/candidate/problems");
      return;
    }
    if (id === "submissions") {
      navigate("/candidate/submissions");
      return;
    }
    navigate(`/candidate/problems/${activeChallengeId}`);
  };

  const RequireRole = ({ role, children }) => {
    if (!session) {
      return <Navigate to="/login" replace />;
    }

    if (session.role !== role) {
      return (
        <Navigate
          to={
            session.role === "candidate"
              ? "/candidate/dashboard"
              : "/recruiter/dashboard"
          }
          replace
        />
      );
    }

    return children;
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {session && (
        <Navbar
          navItems={
            session.role === "candidate" ? candidateNavItems : recruiterNavItems
          }
          activeNavId={
            session.role === "candidate" ? activeCandidateNavId : undefined
          }
          onNavItemClick={
            session.role === "candidate" ? handleCandidateNavClick : undefined
          }
          onLogoClick={() =>
            navigate(
              session.role === "candidate"
                ? "/candidate/dashboard"
                : "/recruiter/dashboard",
            )
          }
          subtitle={
            session.role === "candidate"
              ? "Candidate Workspace"
              : "Recruiter Workspace"
          }
          ctaLabel="Logout"
          onCtaClick={handleLogout}
        />
      )}

      <Routes>
        <Route
          path="/login"
          element={
            session ? (
              <Navigate
                to={
                  session.role === "candidate"
                    ? "/candidate/dashboard"
                    : "/recruiter/dashboard"
                }
                replace
              />
            ) : (
              <AuthScreen
                users={users}
                recruiters={recruiters}
                onLogin={handleLogin}
              />
            )
          }
        />

        <Route
          path="/candidate/dashboard"
          element={
            <RequireRole role="candidate">
              <main>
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
              </main>
            </RequireRole>
          }
        />

        <Route
          path="/candidate/problems"
          element={
            <RequireRole role="candidate">
              <main>
                <CandidateProblemListPage
                  challenges={challenges}
                  submissions={submissions}
                  onOpenProblem={(challengeId) => {
                    setActiveChallengeId(challengeId);
                    navigate(`/candidate/problems/${challengeId}`);
                  }}
                />
              </main>
            </RequireRole>
          }
        />

        <Route
          path="/candidate/problems/:challengeId"
          element={
            <RequireRole role="candidate">
              <main>
                <CandidateSolveRoute
                  challenges={challenges}
                  activeChallengeId={activeChallengeId}
                  setActiveChallengeId={setActiveChallengeId}
                  memo={memo}
                  onMemoChange={handleMemoChange}
                  onSubmitMemo={handleSubmitMemo}
                  isSubmitting={isSubmitting}
                  result={result}
                  timerText={formatTimer(secondsLeft)}
                />
              </main>
            </RequireRole>
          }
        />

        <Route
          path="/candidate/submissions"
          element={
            <RequireRole role="candidate">
              <main>
                <CandidateSubmissionsPage submissions={submissions} />
              </main>
            </RequireRole>
          }
        />

        <Route
          path="/recruiter/dashboard"
          element={
            <RequireRole role="recruiter">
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
                      Logged in as {activeRecruiter?.name}. Filter candidates,
                      compare verified scores, and shortlist high-signal
                      business talent.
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
                    user={users.find(
                      (user) => user.id === recruiterSelectedUserId,
                    )}
                  />
                </div>
              </main>
            </RequireRole>
          }
        />

        <Route
          path="*"
          element={
            <Navigate
              to={
                session
                  ? session.role === "candidate"
                    ? "/candidate/dashboard"
                    : "/recruiter/dashboard"
                  : "/login"
              }
              replace
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
