import { mockDb } from "@/lib/mockDb";

export default function SharePage({ params }: { params: { submissionId: string } }) {
  const submission = mockDb.getSubmissionByShareToken(params.submissionId);

  if (!submission) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="text-2xl font-semibold text-slate-900">Link expired or not found.</h1>
        <p className="mt-4 text-slate-600">Ask the project owner to generate a new secure share link.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Read-only permit package</h1>
        <p className="mt-3 text-slate-600">
          Watermarked for external review. Downloads are tracked for audit compliance.
        </p>
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-500">
          <p>Package SHA-256</p>
          <p className="mt-2 font-mono text-sm text-slate-700">{submission.packageSha256}</p>
        </div>
        <p className="mt-8 text-sm text-slate-500">
          Accessed via token {submission.shareToken}. Each download is logged for project owners.
        </p>
      </div>
    </main>
  );
}
