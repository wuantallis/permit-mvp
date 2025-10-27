import type { RequirementWithStatus } from "@/types/domain";

export function Checklist({ requirements }: { requirements: RequirementWithStatus[] }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Smart Checklist</h2>
          <p className="mt-1 text-sm text-slate-600">
            Jurisdiction-specific requirements with AI fix hints.
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {requirements.filter((req) => req.artifactStatus === "ok").length} of {requirements.length} complete
        </span>
      </header>
      <ul className="mt-6 space-y-4">
        {requirements.map((requirement) => (
          <li key={requirement.id} className="rounded-2xl border border-slate-200 p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-base font-semibold text-slate-900">{requirement.title}</p>
                <p className="mt-1 text-sm text-slate-600">{requirement.description}</p>
                {requirement.fixHint ? (
                  <p className="mt-2 text-sm text-amber-600">{requirement.fixHint}</p>
                ) : null}
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  requirement.artifactStatus === "ok"
                    ? "bg-emerald-50 text-emerald-700"
                    : requirement.artifactStatus === "needs_fix"
                    ? "bg-amber-50 text-amber-700"
                    : "bg-rose-50 text-rose-700"
                }`}
              >
                {requirement.artifactStatus === "ok"
                  ? "OK"
                  : requirement.artifactStatus === "needs_fix"
                  ? "Needs fix"
                  : "Missing"}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
