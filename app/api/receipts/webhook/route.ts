import { NextResponse } from "next/server";
import { z } from "zod";
import { mockDb } from "@/lib/mockDb";

const schema = z.object({
  submissionId: z.string().uuid(),
  event: z.enum(["queued", "sent", "bounced", "delivered", "opened", "downloaded", "acknowledged"]),
  occurredAt: z.string().datetime(),
  meta: z.record(z.any()).optional()
});

export async function POST(request: Request) {
  const payload = schema.parse(await request.json());
  mockDb.appendTracker(payload.submissionId, {
    status: payload.event,
    occurredAt: payload.occurredAt
  });
  return NextResponse.json({ status: "recorded" });
}
