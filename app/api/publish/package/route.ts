import { NextResponse } from "next/server";
import { z } from "zod";
import { mockDb } from "@/lib/mockDb";
import { buildPermitPackage } from "@/lib/pdf/package";

const schema = z.object({
  projectId: z.string().uuid()
});

export async function POST(request: Request) {
  const json = await request.json();
  const payload = schema.parse(json);
  const project = mockDb.getProject(payload.projectId);
  if (!project) {
    return new NextResponse("Project not found", { status: 404 });
  }
  const requirements = mockDb.listRequirements(project.id);
  const packageResult = buildPermitPackage({
    project: {
      id: project.id,
      title: project.title,
      address: project.address,
      jurisdiction: project.jurisdictionId
    },
    validationSummary: requirements.map((requirement) => ({
      requirement: requirement.title,
      status: requirement.lastCheck ?? "pass",
      checkedAt: new Date().toISOString(),
      department: requirement.department ?? "building"
    })),
    authorizations: []
  });

  return NextResponse.json({
    package: packageResult,
    status: "ready"
  });
}
