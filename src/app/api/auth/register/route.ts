import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { createLocalUser } from "@/lib/local-users";
import { prisma } from "@/lib/prisma";
import { rateLimit, registerSchema } from "@/lib/security";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  const limit = rateLimit(`register:${ip}`);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Çok fazla deneme. Lütfen sonra tekrar deneyin." },
      { status: 429 }
    );
  }

  const parsed = registerSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Geçersiz veri" },
      { status: 400 }
    );
  }

  try {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_NOT_CONFIGURED");
    }

    const exists = await prisma.user.findUnique({ where: { email: parsed.data.email } });
    if (exists) {
      return NextResponse.json({ error: "Bu email zaten kayıtlı." }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    await prisma.user.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        passwordHash,
        role: "user"
      }
    });
  } catch {
    try {
      await createLocalUser(parsed.data);
    } catch (error) {
      if (error instanceof Error && error.message === "EMAIL_EXISTS") {
        return NextResponse.json({ error: "Bu email zaten kayıtlı." }, { status: 409 });
      }
      return NextResponse.json({ error: "Kayıt oluşturulamadı." }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true });
}
