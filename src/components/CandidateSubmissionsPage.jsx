export default function CandidateSubmissionsPage({ submissions }) {
  return (
    <section className="px-4 pb-16 pt-10 md:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Submission History
          </p>
          <h1 className="font-display text-3xl font-bold text-slate-900">
            All your memo submissions
          </h1>
        </div>

        <div className="problem-pane overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900 text-xs uppercase tracking-wider text-white">
              <tr>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Challenge</th>
                <th className="px-4 py-3">Score</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {submissions.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-6 text-center text-slate-500"
                  >
                    No submissions yet. Go to Problems and submit a memo.
                  </td>
                </tr>
              ) : (
                submissions.map((submission) => (
                  <tr
                    key={submission.id}
                    className="odd:bg-white even:bg-slate-50"
                  >
                    <td className="px-4 py-3 text-slate-600">
                      {submission.time}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {submission.challengeTitle}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {submission.score}
                    </td>
                    <td className="px-4 py-3 text-emerald-700">
                      {submission.status}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
