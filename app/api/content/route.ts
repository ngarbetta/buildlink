import { NextResponse } from "next/server";
import { requireRole, requireUser } from "@/lib/auth";
import { contentInclude, findPublishedContent, importContent } from "@/lib/content";
import { prisma } from "@/lib/prisma";

export async function GET() {
  await requireUser();
  const content = await findPublishedContent();
  return NextResponse.json(content);
}

export async function POST(request: Request) {
  await requireRole("ADMIN");
  try {
    const created = await importContent(await request.json());
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Invalid content" }, { status: 400 });
  }
}
