import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { searchContent } from "@/lib/content";

export async function GET(request: Request) {
  await requireUser();
  const url = new URL(request.url);
  const results = await searchContent(url.searchParams.get("q") ?? "");
  return NextResponse.json(results);
}
