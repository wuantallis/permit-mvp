import { NextResponse } from "next/server";
import { z } from "zod";
import { mockDb } from "@/lib/mockDb";
import { evaluateRule } from "@/lib/rules";
import type { RequirementStatus } from "@/types/domain";

const schema = z.object({
  projectId: z.string().uuid(),
  requirementId: z.string(),
  fileType: z.string(),
  aiParse: z
    .object({
      sheets: z.array(z.object({ name: z.string() })).default([]),
      scale: z.string().optional(),
      stamps: z.array(z.object({ type: z.string(), name: z.string(), license: z.string() })).default([]),
      page_count: z.number().optional(),
      code_refs: z.array(z.string()).default([])
    })
    .optional()
});

const mockParse = {
  sheets: [{ name: "A1.0" }],
  scale: "1/4\"=1'-0"",
  stamps: [{ type: "PE", name: "Jane Smith", license: "AZ12345" }],
  page_count: 7,
  code_refs: ["IRC 2018"]
};

export async function POST(request: Request) {
  const json = await request.json();
  const payload = schema.parse(json);
  const aiParse = payload.aiParse ?? mockParse;

  const requirement = mockDb.getRequirement(payload.requirementId);
  const evaluation = requirement
    ? evaluateRule({
        requirementKey: requirement.key,
        scope: requirement.scope,
        aiParse,
        validation: requirement.validation as Record<string, unknown> | null
      })
    : { result: "pass", fixHint: null };

  const status: RequirementStatus = evaluation.result === "pass" ? "ok" : "needs_fix";

  const artifact = mockDb.upsertArtifact({
    projectId: payload.projectId,
    requirementId: payload.requirementId,
    type: payload.fileType,
    status,
    aiParse
  });

  return NextResponse.json({
    artifact,
    aiParse,
    validation: {
      result: evaluation.result,
      fixHint: evaluation.fixHint ?? null
    }
  });
}
