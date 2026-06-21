import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { contentSchema, sanitizeUserText } from "@/lib/security";
import { slugify } from "@/lib/utils";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user || !["admin", "editor"].includes(session.user.role)) {
    return NextResponse.json({ error: "Yetkisiz işlem" }, { status: 403 });
  }

  const raw = await request.json();
  const parsed = contentSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Geçersiz veri" }, { status: 400 });
  }

  const fallbackMovie = {
    id: `local-admin-movie-${Date.now()}`,
    slug: slugify(parsed.data.title),
    title: sanitizeUserText(parsed.data.title),
    shortDescription: sanitizeUserText(parsed.data.shortDescription),
    longDescription: sanitizeUserText(parsed.data.longDescription),
    posterUrl: String(raw.posterUrl || "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"),
    backdropUrl: String(raw.backdropUrl || "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg"),
    releaseYear: parsed.data.releaseYear,
    runtimeMinutes: Number(raw.runtimeMinutes || 110),
    country: sanitizeUserText(String(raw.country || "Türkiye")),
    language: sanitizeUserText(String(raw.language || "Türkçe")),
    ageRating: sanitizeUserText(String(raw.ageRating || "13+")),
    platformInfo: sanitizeUserText(String(raw.platformInfo || "")),
    ticketUrl: raw.ticketUrl ? sanitizeUserText(String(raw.ticketUrl)) : null,
    editorScore: Number(raw.editorScore || 7),
    userScore: 0,
    imageLicense: sanitizeUserText(String(raw.imageLicense || "Kaynak/lisans girilecek.")),
    createdAt: new Date().toISOString()
  };

  if (!process.env.DATABASE_URL) {
    const filePath = path.join(process.cwd(), ".local-admin-content.json");
    let items: typeof fallbackMovie[] = [];
    try {
      items = JSON.parse(await fs.readFile(filePath, "utf8")) as typeof fallbackMovie[];
    } catch {
      items = [];
    }
    items.unshift(fallbackMovie);
    await fs.writeFile(filePath, JSON.stringify(items, null, 2), "utf8");
    return NextResponse.json({ ok: true, movie: fallbackMovie });
  }

  const movie = await prisma.movie.create({
    data: {
      slug: fallbackMovie.slug,
      title: fallbackMovie.title,
      shortDescription: fallbackMovie.shortDescription,
      longDescription: fallbackMovie.longDescription,
      posterUrl: fallbackMovie.posterUrl,
      backdropUrl: fallbackMovie.backdropUrl,
      releaseYear: fallbackMovie.releaseYear,
      runtimeMinutes: fallbackMovie.runtimeMinutes,
      country: fallbackMovie.country,
      language: fallbackMovie.language,
      ageRating: fallbackMovie.ageRating,
      platformInfo: fallbackMovie.platformInfo,
      ticketUrl: fallbackMovie.ticketUrl ?? undefined,
      editorScore: fallbackMovie.editorScore,
      userScore: 0,
      imageLicense: fallbackMovie.imageLicense
    }
  });

  await prisma.auditLog.create({
    data: {
      userId: session.user.id,
      action: "create",
      entity: "Movie",
      entityId: movie.id
    }
  });

  return NextResponse.json({ ok: true, movie });
}
