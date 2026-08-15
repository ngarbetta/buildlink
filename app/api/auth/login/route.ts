import { NextResponse } from "next/server";
import { setSession, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const form = await request.formData();
  const parsed = loginSchema.safeParse({
    email: form.get("email"),
    password: form.get("password")
  });
  if (!parsed.success) return NextResponse.redirect(new URL("/login?error=1", request.url));

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!user) return NextResponse.redirect(new URL("/login?error=1", request.url));

  const valid = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!valid) return NextResponse.redirect(new URL("/login?error=1", request.url));

  setSession(user.id);
  return NextResponse.redirect(new URL("/", request.url));
}
