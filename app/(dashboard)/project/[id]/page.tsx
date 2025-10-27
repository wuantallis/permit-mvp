import Link from "next/link";
import { Checklist } from "@/components/Checklist";
import { CommentsPanel } from "@/components/CommentsPanel";
import { FormsPanel } from "@/components/FormsPanel";
import { PublishPanel } from "@/components/PublishPanel";
import { Uploader } from "@/components/Uploader";
import type { CommentRecord } from "@/components/CommentsPanel";
import type { RequirementWithStatus } from "@/types/domain";

async function fetchProject(id: string) {
  const response = await fetch(`${process.env.APP_URL ?? "http://localhost:3000"}/api/projects/${id}`, {
    next: { revalidate: 0 }
  });
  if (!response.ok) {
    throw new Error("Project not found");
  }
  return response.json();
}

export default async function ProjectDashboardPage({ params }: { params: { id: string } }) {
  const data = await fetchProject(params.id);
  const requirements: RequirementWithStatus[] = data.requirements;
  const comments: CommentRecord[] = data.comments;

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <nav className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/">Home</Link>
        <span>/</span>
        <span>{data.project.title}</span>
      </nav>
      <header className="mt-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">{data.project.title}</h1>
          <p className="mt-2 text-slate-600">
            Jurisdiction brain: {data.project.jurisdictionId} • Scope: {data.project.scope}
          </p>
        </div>
        <span className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
          Status: {data.project.status}
        </span>
      </header>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Checklist requirements={requirements} />
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Upload center</h2>
            <p className="mt-1 text-sm text-slate-600">
              Upload drawings, calculations, and forms. Files parse with AI to run zero-kickback checks.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {requirements.map((requirement) => (
                <div key={requirement.id} className="rounded-2xl border border-slate-200 p-4">
                  <p className="text-sm font-semibold text-slate-900">{requirement.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{requirement.description}</p>
                  <div className="mt-4">
                    <Uploader projectId={data.project.id} requirementId={requirement.id} />
                  </div>
                </div>
              ))}
            </div>
          </section>
          <FormsPanel projectId={data.project.id} />
        </div>
        <div className="space-y-6">
          <PublishPanel
            projectId={data.project.id}
            jurisdictionId={data.project.jurisdictionId}
            requirements={requirements}
            submissions={data.submissions}
          />
          <CommentsPanel projectId={data.project.id} comments={comments} />
        </div>
      </div>
    </main>
  );
}
