import Link from "next/link";

const roles = [
  {
    key: "homeowner",
    title: "Homeowner",
    description: "I&apos;m improving my own home and need a clean permit path."
  },
  {
    key: "handyman",
    title: "Handyman",
    description: "I tackle small jobs and want a city-ready checklist."
  },
  {
    key: "contractor",
    title: "Contractor",
    description: "I manage crews and need jurisdiction intelligence."
  }
];

export default function WizardStartPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold text-slate-900">Let&apos;s get your permit started.</h1>
      <p className="mt-4 text-slate-600">Who&apos;s leading this project?</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {roles.map((role) => (
          <Link
            key={role.key}
            href={{ pathname: "/(wizard)/location", query: { role: role.key } }}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand hover:shadow-md"
          >
            <h2 className="text-lg font-semibold text-slate-900 group-hover:text-brand">
              {role.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600" dangerouslySetInnerHTML={{ __html: role.description }} />
          </Link>
        ))}
      </div>
    </main>
  );
}
