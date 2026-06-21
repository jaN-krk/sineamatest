const TMDB_API = "https://api.themoviedb.org/3";

export type TmdbSearchResult = {
  id: number;
  title?: string;
  name?: string;
  media_type?: "movie" | "tv" | "person";
  release_date?: string;
  first_air_date?: string;
  poster_path?: string;
  backdrop_path?: string;
  vote_average?: number;
  overview?: string;
};

function token() {
  return process.env.TMDB_API_READ_ACCESS_TOKEN || process.env.TMDB_API_KEY;
}

export async function tmdbFetch<T>(path: string, params: Record<string, string> = {}) {
  const key = token();
  if (!key) {
    throw new Error("TMDB_API_KEY or TMDB_API_READ_ACCESS_TOKEN is required");
  }

  const url = new URL(`${TMDB_API}${path}`);
  url.searchParams.set("language", "tr-TR");
  for (const [param, value] of Object.entries(params)) {
    url.searchParams.set(param, value);
  }

  const headers: HeadersInit = key.startsWith("ey")
    ? { Authorization: `Bearer ${key}` }
    : {};
  if (!key.startsWith("ey")) {
    url.searchParams.set("api_key", key);
  }

  const response = await fetch(url, { headers, next: { revalidate: 60 * 60 * 12 } });
  if (!response.ok) {
    throw new Error(`TMDb request failed: ${response.status}`);
  }
  return (await response.json()) as T;
}

export async function searchTmdb(query: string) {
  return tmdbFetch<{ results: TmdbSearchResult[] }>("/search/multi", { query });
}

export async function getTmdbMovie(id: number) {
  return tmdbFetch(`/movie/${id}`, { append_to_response: "credits,videos,images,release_dates" });
}

export async function getTmdbTv(id: number) {
  return tmdbFetch(`/tv/${id}`, { append_to_response: "credits,videos,images,content_ratings" });
}
