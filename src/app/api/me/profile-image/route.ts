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
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Giris gerekli." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as { image?: string } | null;
  const image = parseImage(body?.image);
  if (body?.image && !image) {
    return NextResponse.json({ error: "Gecerli bir gorsel URL girin." }, { status: 400 });
  }

  if (process.env.DATABASE_URL) {
    try {
      const user = await prisma.user.update({
        where: { id: session.user.id },
        data: { image },
        select: { id: true, image: true }
      });
      return NextResponse.json({ ok: true, user });
    } catch {
      // Local fallback handles development without a configured database.
    }
  }

  try {
    const user = await updateLocalUserImage(session.user.id, image);
    return NextResponse.json({ ok: true, user: { id: user.id, image: user.image } });
  } catch {
    return NextResponse.json({ error: "Kullanici bulunamadi." }, { status: 404 });
  }
}
