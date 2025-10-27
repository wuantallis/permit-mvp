import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { z } from "zod";
import { mockDb } from "@/lib/mockDb";

const schema = z.object({
  projectId: z.string().uuid(),
  jurisdictionId: z.string().uuid(),
  package: z.object({ pdfContent: z.string(), zipContent: z.string(), sha256: z.string() })
});

export async function POST(request: Request) {
  const payload = schema.parse(await request.json());
  const shareToken = randomUUID();
  const submission = mockDb.createSubmission({
    projectId: payload.projectId,
    jurisdictionId: payload.jurisdictionId,
    method: "share_link",
    packageSha256: payload.package.sha256,
    shareToken
  });
  return NextResponse.json({ submission, shareUrl: `${process.env.APP_URL ?? "http://localhost:3000"}/share/${shareToken}` });
}
