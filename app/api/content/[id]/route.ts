import { NextResponse } from "next/server";
import { requireRole, requireUser } from "@/lib/auth";
import { replaceContent } from "@/lib/admin-content";
import { contentInclude, findContentById } from "@/lib/content";
import { prisma } from "@/lib/prisma";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  await requireUser();
  const content = await findContentById(params.id);
  if (!content) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(content);
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  await requireRole("ADMIN");
  try {
    await replaceContent(params.id, await request.json());
    const updated = await prisma.contentItem.findUnique({ where: { id: params.id }, include: contentInclude });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Invalid content" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  await requireRole("ADMIN");
  await prisma.contentItem.update({ where: { id: params.id }, data: { status: "ARCHIVED" } });
  return NextResponse.json({ ok: true });
}
