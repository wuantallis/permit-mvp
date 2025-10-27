import { NextResponse } from "next/server";
import { mockDb } from "@/lib/mockDb";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const requirements = mockDb.listRequirements(params.id);
  return NextResponse.json({ requirements });
}
