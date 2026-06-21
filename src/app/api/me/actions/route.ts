import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getActivityState, setRating, toggleActivity, type MediaSnapshot } from "@/lib/user-activity";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Giriş gerekli" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  if (!slug) return NextResponse.json({ error: "slug gerekli" }, { status: 400 });

  const state = await getActivityState(session.user.id, slug);
  return NextResponse.json(state);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Giriş gerekli" }, { status: 401 });

  const body = (await request.json()) as {
    kind?: "favorite" | "watched" | "watch_later" | "rating";
    media?: MediaSnapshot;
    score?: number;
  };

  if (!body.media?.slug || !body.kind) {
    return NextResponse.json({ error: "Eksik medya veya işlem" }, { status: 400 });
  }

  if (body.kind === "rating") {
    const score = await setRating(session.user.id, body.media, Number(body.score || 0));
    return NextResponse.json({ ok: true, rating: score });
  }

  const active = await toggleActivity(session.user.id, body.kind, body.media);
  const state = await getActivityState(session.user.id, body.media.slug);
  return NextResponse.json({ ok: true, active, state });
}
