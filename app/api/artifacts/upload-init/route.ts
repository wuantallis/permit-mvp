import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  projectId: z.string().uuid(),
  requirementId: z.string(),
  fileName: z.string(),
  fileType: z.string()
});

export async function POST(request: Request) {
  const json = await request.json();
  const payload = schema.parse(json);
  const url = `https://mock-storage.local/${payload.projectId}/${encodeURIComponent(payload.fileName)}`;
  return NextResponse.json({ url, fields: {}, method: "PUT" });
}
