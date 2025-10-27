"use client";

import { useState } from "react";
import { useToast } from "@/components/Toast";

export function Uploader({ projectId, requirementId }: { projectId: string; requirementId: string }) {
  const [isUploading, setIsUploading] = useState(false);
  const { showToast } = useToast();

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      await fetch("/api/artifacts/upload-init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          requirementId,
          fileName: file.name,
          fileType: file.type
        })
      });
      await fetch("/api/artifacts/parse-validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId,
          requirementId,
          fileType: file.type
        })
      });
      showToast("Upload parsed and validated", "success");
    } catch (error) {
      console.error(error);
      showToast("Upload failed", "error");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <label className="flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
      <span className="font-medium text-slate-700">Drop files or click to upload</span>
      <span className="mt-1 text-xs text-slate-400">PDF, DOCX, or images up to 50MB.</span>
      <input type="file" className="hidden" onChange={handleUpload} disabled={isUploading} />
    </label>
  );
}
