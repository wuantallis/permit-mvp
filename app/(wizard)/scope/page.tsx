"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { scopeOptions } from "@/lib/mockData";
import { createProject } from "@/lib/projects-client";
import type { ProjectScope } from "@/types/domain";

export default function WizardScopePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = searchParams.get("role") ?? "homeowner";
  const address = searchParams.get("address") ?? "";
  const jurisdictionId = searchParams.get("jurisdictionId");
  const [selected, setSelected] = useState<ProjectScope | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async () => {
    if (!selected || !jurisdictionId) return;
    try {
      setIsSubmitting(true);
      const project = await createProject({
        title: `${role} project`,
        scope: selected,
        jurisdictionId,
        address
      });
      router.push(`/(dashboard)/project/${project.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create project");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-semibold text-slate-900">What are you planning?</h1>
      <p className="mt-4 text-slate-600">
        Choose the scope that best describes your work. We&apos;ll load the right requirements and forms.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {scopeOptions.map((scope) => (
          <button
            key={scope.key}
            type="button"
            onClick={() => setSelected(scope.key)}
            className={`h-full rounded-2xl border p-6 text-left transition ${
              selected === scope.key
                ? "border-brand bg-white shadow-lg"
                : "border-slate-200 bg-white hover:border-brand"
            }`}
          >
            <h2 className="text-lg font-semibold text-slate-900">{scope.title}</h2>
            <p className="mt-3 text-sm text-slate-600">{scope.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-500">
              {scope.highlights.map((highlight) => (
                <li key={highlight}>• {highlight}</li>
              ))}
            </ul>
          </button>
        ))}
      </div>
      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
      <button
        type="button"
        onClick={handleCreate}
        disabled={!selected || isSubmitting || !jurisdictionId}
        className="mt-8 w-full rounded-full bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {isSubmitting ? "Creating project..." : "Create project and continue"}
      </button>
    </main>
  );
}
