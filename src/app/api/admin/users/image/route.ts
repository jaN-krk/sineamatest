import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { updateLocalUserImage } from "@/lib/local-users";
import { prisma } from "@/lib/prisma";
import { sanitizeUserText } from "@/lib/security";

function parseImage(value: unknown) {
  const input = sanitizeUserText(String(value || "")).trim();
  if (!input) return null;

  try {
    const url = new URL(input);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user || !["admin", "editor"].includes(session.user.role)) {
    return NextResponse.json({ error: "Yetkisiz işlem." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as { userId?: string; image?: string } | null;
  if (!body?.userId) {
    return NextResponse.json({ error: "Kullanıcı seçilmedi." }, { status: 400 });
  }

  const image = parseImage(body.image);
  if (body.image && !image) {
    return NextResponse.json({ error: "Geçerli bir görsel URL girin." }, { status: 400 });
  }

  if (process.env.DATABASE_URL) {
    try {
      const user = await prisma.user.update({
        where: { id: body.userId },
        data: { image },
        select: { id: true, image: true }
      });
      return NextResponse.json({ ok: true, user });
    } catch {
      // Local fallback handles development without a configured database.
    }
  }

  try {
    const user = await updateLocalUserImage(body.userId, image);
    return NextResponse.json({ ok: true, user: { id: user.id, image: user.image } });
  } catch {
    return NextResponse.json({ error: "Kullanıcı bulunamadı." }, { status: 404 });
  }
}
