import { NextResponse } from "next/server";
import { clearSession } from "@/lib/auth";
import { appUrl } from "@/lib/redirect";

export async function POST(request: Request) {
  clearSession();
  return NextResponse.redirect(appUrl(request, "/login"));
}
