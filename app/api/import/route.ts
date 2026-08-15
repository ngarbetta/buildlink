import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { importContent } from "@/lib/content";

export async function POST(request: Request) {
  await requireRole("ADMIN");
  const body = await request.json();
  const payloads = Array.isArray(body) ? body : [body];

  try {
    const results = [];
    for (const payload of payloads) {
      results.push(await importContent(payload));
    }
    return NextResponse.json({ imported: results.length, items: results }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Invalid import" }, { status: 400 });
  }
}
