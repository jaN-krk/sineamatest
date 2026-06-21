import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { rateLimit, sanitizeUserText } from "@/lib/security";
import { createComment, getComments, type MediaSnapshot } from "@/lib/user-activity";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  if (!slug) return NextResponse.json({ comments: [] });
  const comments = await getComments(slug, true);
  return NextResponse.json({ comments });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Yorum için giriş yapmalısınız." }, { status: 401 });
  }

  const limit = rateLimit(`comment:${session.user.id}`);
  if (!limit.ok) {
    return NextResponse.json({ error: "Çok hızlı yorum gönderiyorsunuz." }, { status: 429 });
  }

  const body = (await request.json()) as {
    media?: MediaSnapshot;
    body?: string;
    title?: string;
    type?: string;
    rating?: number;
    spoiler?: boolean;
  };
  const text = sanitizeUserText(String(body.body ?? ""));
  if (!body.media?.slug) return NextResponse.json({ error: "Medya bilgisi eksik." }, { status: 400 });
  if (text.length < 3) return NextResponse.json({ error: "Yorum çok kısa." }, { status: 400 });

  const id = await createComment({
    userId: session.user.id,
    userName: session.user.name,
    media: body.media,
    body: text,
    title: body.title,
    type: body.type || "general",
    rating: body.rating,
    spoiler: Boolean(body.spoiler)
  });

  return NextResponse.json({ ok: true, id });
}
