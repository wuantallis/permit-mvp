import { NextResponse } from "next/server";
import { z } from "zod";
import { mockDb } from "@/lib/mockDb";

const schema = z.object({
  projectId: z.string().uuid(),
  jurisdictionId: z.string().uuid(),
  confirmation: z.string().min(1)
});

export async function POST(request: Request) {
  const payload = schema.parse(await request.json());
  const submission = mockDb.createSubmission({
    projectId: payload.projectId,
    jurisdictionId: payload.jurisdictionId,
    method: "portal",
    packageSha256: payload.confirmation
  });
  return NextResponse.json({ submission, status: "logged" });
}
