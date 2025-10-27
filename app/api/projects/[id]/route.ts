import { NextResponse } from "next/server";
import { mockDb } from "@/lib/mockDb";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const project = mockDb.getProject(params.id);
  if (!project) {
    return new NextResponse("Project not found", { status: 404 });
  }

  const requirements = mockDb.listRequirements(project.id);
  const submissions = mockDb.listSubmissions(project.id);
  const comments = mockDb.listComments(project.id);

  return NextResponse.json({
    project,
    requirements,
    submissions: submissions.map((submission) => ({
      ...submission,
      tracker: mockDb.listTracker(submission.id)
    })),
    comments
  });
}
