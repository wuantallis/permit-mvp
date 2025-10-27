import { NextResponse } from "next/server";
import { z } from "zod";
import { commentMapperAdapter } from "@/lib/adapters/llm";
import { mockDb } from "@/lib/mockDb";

const schema = z.object({
  projectId: z.string().uuid(),
  department: z.string().min(1),
  commentText: z.string().min(3)
});

export async function POST(request: Request) {
  const payload = schema.parse(await request.json());
  const insight = await commentMapperAdapter.mapComment(payload.commentText);
  const requirementId = mockDb
    .listRequirements(payload.projectId)
    .find((requirement) => requirement.key === insight.mappedRequirementKey)?.id;
  const record = mockDb.addComment({
    projectId: payload.projectId,
    department: payload.department,
    commentText: payload.commentText,
    mappedRequirementId: requirementId ?? null
  });

  return NextResponse.json({ comment: record, insight });
}
