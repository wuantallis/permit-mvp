import type { SubmissionTrackerEntry } from "@/types/domain";

export function Tracker({ entries }: { entries: SubmissionTrackerEntry[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {entries.map((entry) => (
        <span key={`${entry.status}-${entry.occurredAt}`} className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
          {entry.status}
        </span>
      ))}
    </div>
  );
}
