import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { trackPageView, type MediaSnapshot } from "@/lib/user-activity";

function hashIp(value: string | null) {
  if (!value) return null;
  return createHash("sha256").update(value).digest("hex").slice(0, 32);
}

export async function POST(request: Request) {
  const session = await auth();
  const body = (await request.json()) as { path?: string; media?: MediaSnapshot };
  if (!body.path) return NextResponse.json({ error: "path gerekli" }, { status: 400 });

  await trackPageView({
    path: body.path,
    media: body.media,
    userId: session?.user?.id ?? null,
    ipHash: hashIp(request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip")),
    userAgent: request.headers.get("user-agent")
  });

  return NextResponse.json({ ok: true });
}
