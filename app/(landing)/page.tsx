import Link from "next/link";
import { ArrowRight } from "lucide-react";

const bulletPoints = [
  "Jurisdiction-smart checklists for every scope",
  "AI pre-checks flag missing stamps, scales, and forms",
  "Publish via email, portal assist, or secure share"
];

export default function LandingPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col items-center gap-12 px-6 py-24 text-center">
      <span className="rounded-full bg-brand-light px-4 py-1 text-sm font-semibold text-brand-dark">
        Zero-Kickback Permit MVP
      </span>
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        Submit city-ready permit packages with confidence.
      </h1>
      <p className="max-w-2xl text-lg text-slate-600">
        The guided workspace for DIY homeowners, handymen, and small contractors. We block submission until every requirement passes—so you get permits approved on the first try.
      </p>
      <ul className="grid w-full gap-4 text-left sm:grid-cols-3">
        {bulletPoints.map((point) => (
          <li key={point} className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-base font-medium text-slate-700">{point}</p>
          </li>
        ))}
      </ul>
      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <Link
          href="/(wizard)/start"
          className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-lg font-semibold text-white shadow-lg transition hover:bg-brand-dark"
        >
          Start my permit <ArrowRight className="h-4 w-4" />
        </Link>
        <p className="text-sm text-slate-500">No kickbacks. No guesswork. Just clean approvals.</p>
      </div>
    </main>
  );
}
