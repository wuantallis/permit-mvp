import { NextResponse } from "next/server";
import { z } from "zod";
import { emailAdapter } from "@/lib/adapters/email";
import { mockDb } from "@/lib/mockDb";

const schema = z.object({
  projectId: z.string().uuid(),
  jurisdictionId: z.string().uuid(),
  recipients: z.array(z.string().email()).nonempty(),
  subject: z.string(),
  body: z.string(),
  package: z.object({ pdfContent: z.string(), zipContent: z.string(), sha256: z.string() })
});

export async function POST(request: Request) {
  const payload = schema.parse(await request.json());
  const result = await emailAdapter.send({
    to: payload.recipients,
    subject: payload.subject,
    html: payload.body,
    attachments: [
      { filename: "PermitPackage.pdf", content: payload.package.pdfContent },
      { filename: "PermitPackage.zip", content: payload.package.zipContent }
    ]
  });

  const submission = mockDb.createSubmission({
    projectId: payload.projectId,
    jurisdictionId: payload.jurisdictionId,
    method: "email",
    packageSha256: payload.package.sha256,
    messageId: result.messageId
  });

  return NextResponse.json({
    submission,
    delivery: result
  });
}
