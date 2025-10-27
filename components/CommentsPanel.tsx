"use client";

import { useState } from "react";
import { useToast } from "@/components/Toast";

export type CommentRecord = {
  id: string;
  department: string;
  commentText: string;
  resolutionStatus: string;
  mappedRequirementId?: string | null;
};

type CommentsPanelProps = {
  projectId: string;
  comments: CommentRecord[];
};

export function CommentsPanel({ projectId, comments }: CommentsPanelProps) {
  const [comment, setComment] = useState("");
  const [department, setDepartment] = useState("Building");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async () => {
    if (!comment) return;
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/comments/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, commentText: comment, department })
      }).then((res) => res.json());
      showToast(`Mapped to ${response.insight.mappedRequirementKey ?? "manual review"}`, "info");
      setComment("");
    } catch (error) {
      console.error(error);
      showToast("Unable to ingest comment", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Corrections & reviewer comments</h2>
      <p className="mt-1 text-sm text-slate-600">
        Paste reviewer notes. We map them to checklist items and block resubmittal until resolved.
      </p>
      <div className="mt-4 space-y-3">
        <select
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        >
          <option>Building</option>
          <option>Zoning</option>
          <option>Fire</option>
        </select>
        <textarea
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          rows={4}
          placeholder="Paste the reviewer comment here..."
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting || !comment}
          className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white disabled:bg-slate-300"
        >
          {isSubmitting ? "Mapping..." : "Map comment"}
        </button>
      </div>
      <ul className="mt-6 space-y-3">
        {comments.map((item) => (
          <li key={item.id} className="rounded-2xl border border-slate-200 px-4 py-3">
            <p className="text-sm font-semibold text-slate-900">{item.department}</p>
            <p className="mt-1 text-sm text-slate-600">{item.commentText}</p>
            <p className="mt-1 text-xs uppercase text-amber-600">Status: {item.resolutionStatus}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
