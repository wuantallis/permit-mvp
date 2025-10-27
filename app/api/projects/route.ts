import { NextResponse } from "next/server";
import { z } from "zod";
import { mockDb } from "@/lib/mockDb";
import { maskedLog } from "@/lib/security/logMask";

const createProjectSchema = z.object({
  title: z.string().min(1),
  scope: z.string().min(1),
  jurisdictionId: z.string().uuid(),
  address: z.string().min(1)
});

export async function POST(request: Request) {
  const json = await request.json();
  const payload = createProjectSchema.parse(json);
  const project = mockDb.createProject(payload);
  maskedLog("project.created", { projectId: project.id, address: payload.address });
  return NextResponse.json({ id: project.id, title: project.title });
}
