"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { JurisdictionOption, mockJurisdictionLookup } from "@/lib/mockData";

export default function WizardLocationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = searchParams.get("role") ?? "homeowner";
  const [address, setAddress] = useState("");
  const [options, setOptions] = useState<JurisdictionOption[]>([]);
  const [selected, setSelected] = useState<JurisdictionOption | null>(null);

  const handleSearch = (value: string) => {
    setAddress(value);
    setOptions(mockJurisdictionLookup(value));
  };

  const handleNext = () => {
    if (!selected) return;
    const params = new URLSearchParams({
      role,
      address: selected.formattedAddress,
      jurisdictionId: selected.id
    });
    router.push(`/(wizard)/scope?${params.toString()}`);
  };

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold text-slate-900">Where is the work happening?</h1>
      <p className="mt-4 text-slate-600">We&apos;ll route you to the right jurisdiction brain.</p>
      <div className="mt-8 space-y-4">
        <input
          value={address}
          onChange={(event) => handleSearch(event.target.value)}
          placeholder="Start typing an address..."
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base shadow-sm focus:border-brand focus:outline-none"
        />
        <div className="space-y-3">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelected(option)}
              className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                selected?.id === option.id
                  ? "border-brand bg-brand/10 text-brand-dark"
                  : "border-slate-200 bg-white text-slate-700 hover:border-brand"
              }`}
            >
              <p className="font-medium">{option.formattedAddress}</p>
              <p className="text-sm text-slate-500">Jurisdiction: {option.jurisdictionName}</p>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleNext}
          disabled={!selected}
          className="w-full rounded-full bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Continue to scope
        </button>
      </div>
    </main>
  );
}
