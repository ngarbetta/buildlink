import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { progressSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const user = await requireUser();
  const parsed = progressSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid progress payload" }, { status: 400 });

  const updated = await prisma.userContentProgress.upsert({
    where: { userId_contentId: { userId: user.id, contentId: parsed.data.contentId } },
    update: {
      status: parsed.data.status,
      isFavourite: parsed.data.isFavourite,
      lastViewedAt: new Date()
    },
    create: {
      userId: user.id,
      contentId: parsed.data.contentId,
      status: parsed.data.status ?? "VIEWED",
      isFavourite: parsed.data.isFavourite ?? false,
      viewCount: 1,
      lastViewedAt: new Date()
    }
  });

  return NextResponse.json(updated);
}
