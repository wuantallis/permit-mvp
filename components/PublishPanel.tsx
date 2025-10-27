"use client";

import { useState } from "react";
import { useToast } from "@/components/Toast";
import type { RequirementWithStatus, SubmissionTrackerEntry } from "@/types/domain";

const channels = [
  { key: "email", title: "Email Submit", description: "Send the package to the city inbox with cover sheet." },
  { key: "portal", title: "Portal Assist", description: "Log that you submitted via the city portal." },
  { key: "share_link", title: "Secure Share Link", description: "Generate a read-only package link." }
];

const publishCopy = {
  ready: "You’re 2 items away from publishing. Let’s finish strong.",
  blocked: "Complete required checklist items before publishing."
};

type PublishPanelProps = {
  projectId: string;
  jurisdictionId: string;
  requirements: RequirementWithStatus[];
  submissions: Array<{ id: string; method: string; createdAt: string; tracker: SubmissionTrackerEntry[] }>;
};

export function PublishPanel({ projectId, jurisdictionId, requirements, submissions }: PublishPanelProps) {
  const [selectedChannel, setSelectedChannel] = useState<string>(channels[0].key);
  const [isPublishing, setIsPublishing] = useState(false);
  const { showToast } = useToast();

  const incompleteCount = requirements.filter((requirement) => requirement.artifactStatus !== "ok").length;
  const isBlocked = incompleteCount > 0;

  const handlePublish = async () => {
    if (isBlocked) {
      showToast("Resolve checklist items before publishing", "error");
      return;
    }

    setIsPublishing(true);
    try {
      const packageResponse = await fetch("/api/publish/package", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId })
      }).then((res) => res.json());

      if (selectedChannel === "email") {
        await fetch("/api/publish/email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectId,
            jurisdictionId,
            recipients: ["permits@example.com"],
            subject: "Permit package ready",
            body: "<p>Permit package sent via Zero-Kickback Permit.</p>",
            package: packageResponse.package
          })
        });
      } else if (selectedChannel === "share_link") {
        await fetch("/api/publish/share", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ projectId, jurisdictionId, package: packageResponse.package })
        });
      } else {
        await fetch("/api/publish/portal-log", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ projectId, jurisdictionId, confirmation: packageResponse.package.sha256 })
        });
      }
      showToast("Publish complete", "success");
    } catch (error) {
      console.error(error);
      showToast("Publish failed", "error");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Publish to City</h2>
          <p className="mt-1 text-sm text-slate-600">
            Blocked until all jurisdictional checks pass.
          </p>
        </div>
        <span className="text-sm text-slate-500">
          {isBlocked ? publishCopy.blocked : publishCopy.ready}
        </span>
      </header>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {channels.map((channel) => (
          <button
            key={channel.key}
            type="button"
            onClick={() => setSelectedChannel(channel.key)}
            className={`rounded-2xl border p-4 text-left transition ${
              selectedChannel === channel.key
                ? "border-brand bg-brand/10 text-brand-dark"
                : "border-slate-200 bg-white hover:border-brand"
            }`}
          >
            <p className="text-base font-semibold">{channel.title}</p>
            <p className="mt-2 text-sm text-slate-600">{channel.description}</p>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={handlePublish}
        disabled={isBlocked || isPublishing}
        className="mt-6 w-full rounded-full bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {isPublishing ? "Publishing..." : "Publish now"}
      </button>
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-slate-700">Submission tracker</h3>
        <ul className="mt-3 space-y-2">
          {submissions.map((submission) => (
            <li key={submission.id} className="rounded-2xl border border-slate-200 px-4 py-3">
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <span className="font-semibold uppercase text-slate-900">{submission.method}</span>
                <span>Sent {new Date(submission.createdAt).toLocaleString()}</span>
                <div className="flex flex-wrap gap-2">
                  {submission.tracker.map((entry) => (
                    <span
                      key={`${submission.id}-${entry.status}`}
                      className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700"
                    >
                      {entry.status}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
