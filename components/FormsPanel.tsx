"use client";

import { useState } from "react";
import { useToast } from "@/components/Toast";

const forms = [
  { key: "application", title: "Permit application", description: "Auto-fill contact and project details." },
  { key: "authorization", title: "Owner authorization", description: "Collect e-signatures for owner/agent." }
];

export function FormsPanel({ projectId }: { projectId: string }) {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const { showToast } = useToast();

  const handleGenerate = async (formKey: string) => {
    setIsLoading(formKey);
    try {
      await fetch("/api/forms/fill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, formKey, fields: {} })
      });
      showToast(`Generated ${formKey}`, "success");
    } catch (error) {
      console.error(error);
      showToast("Unable to fill form", "error");
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Required Forms</h2>
      <p className="mt-1 text-sm text-slate-600">
        We autofill the latest jurisdiction forms. Download and review before signing.
      </p>
      <ul className="mt-6 space-y-3">
        {forms.map((form) => (
          <li key={form.key} className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
            <div>
              <p className="text-base font-medium text-slate-900">{form.title}</p>
              <p className="text-sm text-slate-500">{form.description}</p>
            </div>
            <button
              type="button"
              onClick={() => handleGenerate(form.key)}
              disabled={isLoading === form.key}
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:bg-slate-300"
            >
              {isLoading === form.key ? "Generating..." : "Fill form"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
