import { NextResponse } from "next/server";
import { setSession, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { appUrl } from "@/lib/redirect";
import { loginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const form = await request.formData();
  const parsed = loginSchema.safeParse({
    email: form.get("email"),
    password: form.get("password")
  });
  if (!parsed.success) return NextResponse.redirect(appUrl(request, "/login?error=1"));

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!user) return NextResponse.redirect(appUrl(request, "/login?error=1"));

  const valid = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!valid) return NextResponse.redirect(appUrl(request, "/login?error=1"));

  setSession(user.id);
  return NextResponse.redirect(appUrl(request, "/"));
}
