import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  projectId: z.string().uuid(),
  formKey: z.string(),
  fields: z.record(z.string(), z.string())
});

export async function POST(request: Request) {
  const json = await request.json();
  const payload = schema.parse(json);
  const pdfContent = Buffer.from(`Filled form ${payload.formKey}`).toString("base64");
  return NextResponse.json({ pdfContent, status: "generated" });
}
