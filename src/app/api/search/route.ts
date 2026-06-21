import { NextResponse } from "next/server";
import { searchTmdb } from "@/lib/tmdb";
import { slugify } from "@/lib/utils";

const poster = (path?: string) => (path ? `https://image.tmdb.org/t/p/w92${path}` : null);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const response = await searchTmdb(query);
    const results = response.results
      .filter((item) => item.media_type === "movie" || item.media_type === "tv")
      .slice(0, 8)
      .map((item) => {
        const title = item.title ?? item.name ?? "İsimsiz";
        const year = Number(((item.release_date ?? item.first_air_date ?? "").slice(0, 4))) || null;
        const slug = `${slugify(title)}-${item.id}`;
        return {
          id: item.id,
          title,
          year,
          type: item.media_type === "tv" ? "series" : "movie",
          href: item.media_type === "tv" ? `/dizi/${slug}` : `/film/${slug}`,
          poster: poster(item.poster_path),
          rating: item.vote_average ?? 0
        };
      });

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [] });
  }
}
