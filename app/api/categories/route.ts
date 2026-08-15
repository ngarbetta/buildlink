import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  await requireUser();
  const categories = await prisma.category.findMany({
    include: { children: true },
    orderBy: { name: "asc" }
  });
  return NextResponse.json(categories);
}
