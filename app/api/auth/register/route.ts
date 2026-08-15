import { NextResponse } from "next/server";
import { hashPassword, setSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { appUrl } from "@/lib/redirect";
import { registerSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const form = await request.formData();
  const parsed = registerSchema.safeParse({
    name: form.get("name"),
    email: form.get("email"),
    password: form.get("password"),
    nativeLanguage: form.get("nativeLanguage")
  });
  if (!parsed.success) return NextResponse.redirect(appUrl(request, "/register?error=1"));

  try {
    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        passwordHash: await hashPassword(parsed.data.password),
        nativeLanguage: parsed.data.nativeLanguage
      }
    });
    setSession(user.id);
    return NextResponse.redirect(appUrl(request, "/"));
  } catch {
    return NextResponse.redirect(appUrl(request, "/register?error=1"));
  }
}
