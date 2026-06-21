import type { Award, CastProfile, MediaItem } from "@/lib/demo-data";
import { allMovies, findMedia, series } from "@/lib/demo-data";
import { providerInfosForNames, providerService, type ProviderInfo } from "@/lib/provider-service";
import { searchTmdb, tmdbFetch } from "@/lib/tmdb";
import { slugify } from "@/lib/utils";

type TmdbGenre = { id: number; name: string };
type TmdbCast = { name: string; character?: string; profile_path?: string };
type TmdbCrew = { name: string; job: string; department?: string };
type TmdbVideo = { key: string; site: string; type: string; official?: boolean };
type TmdbListItem = {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string;
  backdrop_path?: string;
  vote_average?: number;
  release_date?: string;
  first_air_date?: string;
};
type TmdbListResponse = { results?: TmdbListItem[] };
type CinemaListing = {
  title: string;
  url: string;
  source: "paribu" | "biletinial";
  image?: string;
  description?: string;
  genre?: string;
  releaseDate?: string;
  runtime?: number;
  director?: string;
  cast?: string[];
};

type TmdbMovieDetail = {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path?: string;
  backdrop_path?: string;
  release_date?: string;
  runtime?: number;
  origin_country?: string[];
  original_language?: string;
  genres?: TmdbGenre[];
  vote_average?: number;
  credits?: { cast?: TmdbCast[]; crew?: TmdbCrew[] };
  videos?: { results?: TmdbVideo[] };
};

type TmdbTvDetail = {
  id: number;
  name: string;
  original_name: string;
  overview: string;
  poster_path?: string;
  backdrop_path?: string;
  first_air_date?: string;
  episode_run_time?: number[];
  origin_country?: string[];
  original_language?: string;
  genres?: TmdbGenre[];
  vote_average?: number;
  created_by?: Array<{ name: string }>;
  credits?: { cast?: TmdbCast[]; crew?: TmdbCrew[] };
  videos?: { results?: TmdbVideo[] };
};

export const homeMovieIds = [969681, 693134, 157336, 155, 27205, 550, 13, 278, 238, 680, 299536, 603, 335984];
export const homeTvIds = [94997, 100088, 66732, 119051, 1399, 94605, 37854];
const spotlightTvIds = [94997, 100088, 66732, 119051, 1399, 94605, 76479, 1396];
const spotlightMovieIds = [969681, 693134];

const knownMovieSlugs: Record<string, number> = {
  "spider-man-brand-new-day": 969681,
  "dune-part-two": 693134,
  interstellar: 157336,
  "the-dark-knight": 155,
  inception: 27205,
  "fight-club": 550,
  "forrest-gump": 13,
  "the-shawshank-redemption": 278,
  "the-godfather": 238,
  "pulp-fiction": 680,
  "avengers-infinity-war": 299536,
  "the-matrix": 603,
  "blade-runner-2049": 335984
};

const knownTvSlugs: Record<string, number> = {
  "house-of-the-dragon": 94997,
  "stranger-things": 66732,
  wednesday: 119051,
  "the-last-of-us": 100088,
  "game-of-thrones": 1399,
  arcane: 94605,
  "one-piece": 37854
};

const awardMap: Record<number, Award[]> = {
  157336: [{ name: "Academy Awards", result: "En İyi Görsel Efekt", year: 2015 }],
  155: [{ name: "Academy Awards", result: "2 Oscar", year: 2009 }],
  27205: [{ name: "Academy Awards", result: "4 Oscar", year: 2011 }],
  13: [{ name: "Academy Awards", result: "6 Oscar", year: 1995 }],
  278: [{ name: "Academy Awards", result: "7 Oscar adaylığı", year: 1995 }],
  238: [{ name: "Academy Awards", result: "En İyi Film dahil 3 Oscar", year: 1973 }],
  66732: [{ name: "Emmy Awards", result: "Çoklu teknik dal ödülleri", year: 2017 }],
  119051: [{ name: "Emmy Awards", result: "Adaylıklar", year: 2023 }],
  100088: [{ name: "Emmy Awards", result: "8 ödül", year: 2024 }]
};

const poster = (path?: string) => (path ? `https://image.tmdb.org/t/p/w500${path}` : "/placeholder-poster.jpg");
const backdrop = (path?: string) =>
  path ? `https://image.tmdb.org/t/p/original${path}` : "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg";
const profile = (path?: string) =>
  path ? `https://image.tmdb.org/t/p/w185${path}` : "https://image.tmdb.org/t/p/w185/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg";

function trailerUrl(videos?: { results?: TmdbVideo[] }) {
  const video =
    videos?.results?.find((item) => item.site === "YouTube" && item.type === "Trailer" && item.official) ??
    videos?.results?.find((item) => item.site === "YouTube" && item.type === "Trailer") ??
    videos?.results?.find((item) => item.site === "YouTube");
  return video ? `https://www.youtube.com/watch?v=${video.key}` : "https://www.youtube.com";
}

function castProfiles(cast?: TmdbCast[]): CastProfile[] {
  return (cast ?? [])
    .filter((member) => member.name)
    .slice(0, 12)
    .map((member) => ({
      name: member.name,
      character: member.character || "Oyuncu",
      image: profile(member.profile_path)
    }));
}

function peopleNames(cast?: TmdbCast[]) {
  return (cast ?? []).slice(0, 4).map((member) => member.name);
}

function director(crew?: TmdbCrew[]) {
  return crew?.find((member) => member.job === "Director")?.name ?? "Yönetmen bilgisi";
}

function writers(crew?: TmdbCrew[]) {
  const names = (crew ?? [])
    .filter((member) => ["Writer", "Screenplay", "Story"].includes(member.job))
    .map((member) => member.name);
  return [...new Set(names)].slice(0, 3);
}

function platforms(providers: ProviderInfo[]) {
  return providers.map((provider) => provider.name);
}

export type HydratedMediaItem = MediaItem & {
  tmdbId?: number;
  providerLogos?: ProviderInfo[];
};

type StaticMediaInput = Omit<HydratedMediaItem, "cast" | "characters" | "imageLicense" | "providerLogos"> & {
  castProfiles: CastProfile[];
};

function staticMedia(input: StaticMediaInput): HydratedMediaItem {
  return {
    ...input,
    cast: input.castProfiles.map((member) => member.name),
    characters: input.castProfiles.map((member) => member.character),
    providerLogos: providerInfosForNames(input.platforms),
    imageLicense: "Görseller TMDb image CDN üzerinden gösterilir."
  };
}

function withProviderLogos(item: MediaItem): HydratedMediaItem {
  return {
    ...item,
    providerLogos: providerInfosForNames(item.platforms)
  };
}

function uniqueMedia<T extends MediaItem>(items: T[]) {
  return items.filter((item, index, list) => list.findIndex((candidate) => candidate.slug === item.slug) === index);
}

const staticSpotlightMovies: HydratedMediaItem[] = [
  staticMedia({
    tmdbId: 969681,
    slug: "spider-man-brand-new-day",
    title: "Örümcek-Adam: Yepyeni Bir Gün",
    originalTitle: "Spider-Man: Brand New Day",
    type: "movie",
    poster: poster("/v8bjfMGUphPUQ2WLc718sHOueGs.jpg"),
    backdrop: backdrop("/vjMvFSmGUxEtqVdaZgvFee9XkZl.jpg"),
    year: 2026,
    runtime: 140,
    country: "ABD",
    language: "EN",
    genres: ["Bilim Kurgu", "Aksiyon", "Macera"],
    platforms: ["Sinema"],
    rating: 0,
    editorRating: 8.4,
    ageRating: "13+",
    summary: "Yeni Spider-Man filmi 2026 yazının en çok beklenen sinema başlıklarından biri.",
    longDescription:
      "Peter Parker'ın yeni dönemini başlatacak film için vizyon tarihi, oyuncu haberleri, fragman ve bilet bağlantıları bu sayfada toplanır.",
    director: "Destin Daniel Cretton",
    writers: ["Erik Sommers", "Chris McKenna", "Justin Kuritzkes"],
    castProfiles: [
      { name: "Tom Holland", character: "Peter Parker / Spider-Man", image: profile("/xKBAaPIa1c7tzZD3Y0MhBLv4hPE.jpg") },
      { name: "Zendaya", character: "MJ", image: profile("/yCpzzMJ9gS7Rp7xgrVOsntW1m7D.jpg") },
      { name: "Sadie Sink", character: "Oyuncu", image: profile("/fV0KHJcK3fYX2acMorDUf1Uv9mY.jpg") },
      { name: "Jacob Batalon", character: "Ned Leeds", image: profile("/53YhaL4xw4Sb1ssoHkeSSBaO29c.jpg") },
      { name: "Jon Bernthal", character: "Frank Castle / Punisher", image: profile("/o0t6EVkJOrFAjESDilZUlf46IbQ.jpg") }
    ],
    awards: [],
    trailerUrl: "https://www.youtube.com/watch?v=yJSu8PqU9gM",
    ticketUrl: "https://www.paribucineverse.com/vizyondakiler",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 3, horror: 1, sexuality: 1, profanity: 2 }
  })
];

const staticSpotlightShows: HydratedMediaItem[] = [
  staticMedia({
    tmdbId: 94997,
    slug: "house-of-the-dragon",
    title: "House of the Dragon",
    originalTitle: "House of the Dragon",
    type: "series",
    poster: poster("/6YM292PX2gSIBk16hufmlGT3iQW.jpg"),
    backdrop: backdrop("/577eXC8wFQT0eUrJcgznSiFPRmk.jpg"),
    year: 2022,
    runtime: 60,
    country: "ABD",
    language: "EN",
    genres: ["Bilim Kurgu & Fantazi", "Dram", "Aksiyon & Macera"],
    platforms: ["HBO Max"],
    rating: 8.3,
    editorRating: 8.8,
    ageRating: "18+",
    summary: "Targaryen Hanesi'nin güç savaşını ve yeni sezon gündemini tek yerde takip et.",
    longDescription: "Game of Thrones evreninin 200 yıl öncesinde geçen dizi; sezon haberleri, karakter ilişkileri, oyuncular ve platform bilgileriyle öne çıkar.",
    director: "Ryan Condal, George R. R. Martin",
    writers: ["Ryan Condal", "George R. R. Martin"],
    castProfiles: [
      { name: "Matt Smith", character: "Prince Daemon Targaryen", image: profile("/wxMdHj4UA6LgIU5MiA7CKySZeVU.jpg") },
      { name: "Emma D'Arcy", character: "Princess Rhaenyra Targaryen", image: profile("/9Zlmb7VmtVCxkLq5yqFFRRxCaED.jpg") },
      { name: "Olivia Cooke", character: "Queen Alicent Hightower", image: profile("/eIpUKrBoddAM0PoNv8n2Mq99VO1.jpg") },
      { name: "Steve Toussaint", character: "Lord Corlys Velaryon", image: profile("/sNjMpDYLVu6l79iP0olrYDaNlrD.jpg") }
    ],
    awards: [{ name: "Emmy Awards", result: "Adaylıklar", year: 2023 }],
    trailerUrl: "https://www.youtube.com/watch?v=arsTevK_dCY",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 5, horror: 2, sexuality: 2, profanity: 3 }
  }),
  staticMedia({
    tmdbId: 100088,
    slug: "the-last-of-us",
    title: "The Last of Us",
    originalTitle: "The Last of Us",
    type: "series",
    poster: poster("/cdbDsn2hqLL7x804GixzPP8AiBE.jpg"),
    backdrop: backdrop("/acevLdSl5I2MK5RYAm7gwAndt1w.jpg"),
    year: 2023,
    runtime: 55,
    country: "ABD",
    language: "EN",
    genres: ["Dram", "Gerilim"],
    platforms: ["HBO Max"],
    rating: 8.4,
    editorRating: 8.9,
    ageRating: "18+",
    summary: "Joel ve Ellie'nin salgın sonrası yolculuğu; yeni sezon gündemiyle tekrar öne çıkıyor.",
    longDescription: "The Last of Us, oyuncuları, bölüm analizleri ve platform bilgisiyle güncel dizi aramalarının merkezindedir.",
    director: "Craig Mazin, Neil Druckmann",
    writers: ["Craig Mazin", "Neil Druckmann"],
    castProfiles: [
      { name: "Bella Ramsey", character: "Ellie Williams", image: profile("/vDbgxc7RYawpB1wK7JDEj62j06H.jpg") },
      { name: "Gabriel Luna", character: "Tommy Miller", image: profile("/bIPORtYxTJPEUJIThbZrpqf4A11.jpg") },
      { name: "Isabela Merced", character: "Dina", image: profile("/4SolFI9dwyPm6BXcb3PDcOYzSEl.jpg") }
    ],
    awards: [{ name: "Emmy Awards", result: "8 ödül", year: 2024 }],
    trailerUrl: "https://www.youtube.com/watch?v=HntYTZyHrV0",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 5, horror: 4, sexuality: 1, profanity: 3 }
  }),
  staticMedia({
    tmdbId: 66732,
    slug: "stranger-things",
    title: "Stranger Things",
    originalTitle: "Stranger Things",
    type: "series",
    poster: poster("/hjVNQA2a12OxkpDEOQTBMbKVZ1K.jpg"),
    backdrop: backdrop("/56v2KjBlU4XaOv9rVYEQypROD7P.jpg"),
    year: 2016,
    runtime: 50,
    country: "ABD",
    language: "EN",
    genres: ["Aksiyon & Macera", "Gizem", "Bilim Kurgu & Fantazi"],
    platforms: ["Netflix"],
    rating: 8.6,
    editorRating: 8.9,
    ageRating: "16+",
    summary: "Hawkins'in gizemi ve yeni sezon beklentisiyle popülerliğini koruyan fenomen dizi.",
    longDescription: "Stranger Things; karakterler, sezon rehberleri, oyuncular ve platform bilgileriyle güçlü bir keşif sayfasıdır.",
    director: "The Duffer Brothers",
    writers: ["The Duffer Brothers"],
    castProfiles: [
      { name: "Winona Ryder", character: "Joyce Byers", image: profile("/8RVrlgtua8b53wmK7oZAAkm0N5O.jpg") },
      { name: "David Harbour", character: "Jim Hopper", image: profile("/qMFtMWlYVtFVyBoBhX5IoA5sN5a.jpg") },
      { name: "Millie Bobby Brown", character: "Eleven / Jane Hopper", image: profile("/kHO7hdNEVuTnQ0OjjrxP1RcAa0e.jpg") }
    ],
    awards: [{ name: "Emmy Awards", result: "Çoklu teknik dal ödülleri", year: 2017 }],
    trailerUrl: "https://www.youtube.com/watch?v=WZ0NsJNMREU",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 3, horror: 4, sexuality: 1, profanity: 2 }
  }),
  staticMedia({
    tmdbId: 119051,
    slug: "wednesday",
    title: "Wednesday",
    originalTitle: "Wednesday",
    type: "series",
    poster: poster("/36xXlhEpQqVVPuiZhfoQuaY4OlA.jpg"),
    backdrop: backdrop("/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg"),
    year: 2022,
    runtime: 47,
    country: "ABD",
    language: "EN",
    genres: ["Bilim Kurgu & Fantazi", "Gizem", "Komedi"],
    platforms: ["Netflix"],
    rating: 8.3,
    editorRating: 8.6,
    ageRating: "13+",
    summary: "Wednesday Addams'ın Nevermore Akademisi'ndeki karanlık ve eğlenceli gizemi.",
    longDescription: "Wednesday oyuncuları, karakter bağlantıları, sezon gündemi ve platform bilgisiyle popüler dizi keşfinde yer alır.",
    director: "Alfred Gough, Miles Millar",
    writers: ["Alfred Gough", "Miles Millar"],
    castProfiles: [
      { name: "Jenna Ortega", character: "Wednesday Addams", image: profile("/dQb6COORkv8liT5FMtXdHuvjUsb.jpg") },
      { name: "Emma Myers", character: "Enid Sinclair", image: profile("/v1Y8RP39135ZOary9M4MbkrCAdn.jpg") },
      { name: "Hunter Doohan", character: "Tyler Galpin", image: profile("/ihno5ut6ha8TaubQFgl5Ozco2K1.jpg") }
    ],
    awards: [{ name: "Emmy Awards", result: "Adaylıklar", year: 2023 }],
    trailerUrl: "https://www.youtube.com/watch?v=Di310WS8zLk",
    familyFriendly: true,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 2, horror: 3, sexuality: 1, profanity: 1 }
  })
];

function fallbackHomeContent() {
  const moviePool = uniqueMedia([...staticSpotlightMovies, ...allMovies.map(withProviderLogos)]);
  const seriesPool = uniqueMedia([...staticSpotlightShows, ...series.map(withProviderLogos)]);
  const all = [...moviePool, ...seriesPool];

  return {
    hero: staticSpotlightMovies[0],
    heroSlides: uniqueMedia([...staticSpotlightMovies, ...staticSpotlightShows, ...moviePool.slice(1, 4)]).slice(0, 8),
    nowPlaying: uniqueMedia([...staticSpotlightMovies, ...moviePool]).slice(0, 8),
    popular: uniqueMedia([...staticSpotlightMovies, ...moviePool.slice(1)]).slice(0, 10),
    editorPicks: moviePool.slice(1, 7),
    upcoming: uniqueMedia([...staticSpotlightMovies, ...moviePool.slice(8)]).slice(0, 8),
    upcomingSeries: seriesPool.slice(0, 6),
    series: seriesPool.slice(0, 10),
    trending: uniqueMedia([...staticSpotlightShows, ...staticSpotlightMovies, ...moviePool.slice(1, 5)]).slice(0, 12),
    all
  };
}

function findStaticMedia(slug: string) {
  return [...staticSpotlightMovies, ...staticSpotlightShows].find((item) => item.slug === slug);
}

function fallbackText(title: string, overview?: string) {
  return overview?.trim() || `${title} için konu, oyuncular, fragman ve platform bilgileri TMDb verisiyle gösterilir.`;
}

function spotlightSummary(id: number, title: string, overview?: string) {
  const cleanOverview = overview?.trim();
  if (cleanOverview) return cleanOverview;
  if (id === 969681) {
    return "Yeni Spider-Man filmi 2026 yazinin en cok beklenen sinema basliklarindan biri. Oyuncu haberleri, fragman, vizyon tarihi ve bilet bilgisi guncellendikce burada toplanir.";
  }
  return fallbackText(title, overview);
}

function slugWithId(title: string, id: number) {
  return `${slugify(title)}-${id}`;
}

function idFromSlug(slug: string) {
  const match = slug.match(/-(\d+)$/);
  return match ? Number(match[1]) : null;
}

async function tmdbList(path: string, params: Record<string, string> = {}) {
  const response = await tmdbFetch<TmdbListResponse>(path, { page: "1", region: "TR", ...params });
  return response.results ?? [];
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function alreadyReleased(item: TmdbListItem) {
  const date = item.release_date || item.first_air_date;
  return !date || date <= todayIso();
}

function idsFromList(items: TmdbListItem[], limit: number) {
  return items
    .filter((item) => item.id && (item.poster_path || item.backdrop_path))
    .sort((a, b) => (b.vote_average ?? 0) - (a.vote_average ?? 0))
    .map((item) => item.id)
    .filter((id, index, ids) => ids.indexOf(id) === index)
    .slice(0, limit);
}

function uniqueIds(...groups: number[][]) {
  return [...new Set(groups.flat())];
}

async function hydrateMovies(ids: number[]) {
  const settled = await Promise.allSettled(ids.map((id) => movieFromTmdb(id)));
  return settled
    .filter((result): result is PromiseFulfilledResult<HydratedMediaItem> => result.status === "fulfilled")
    .map((result) => result.value);
}

function decodeHtml(value: string) {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&uuml;/g, "ü")
    .replace(/&ouml;/g, "ö")
    .replace(/&ccedil;/g, "ç")
    .replace(/&Uuml;/g, "Ü")
    .replace(/&Ouml;/g, "Ö")
    .replace(/&Ccedil;/g, "Ç")
    .trim();
}

function namesFromSchema(value: unknown): string[] {
  const list = Array.isArray(value) ? value : value ? [value] : [];
  return list
    .map((item) => (typeof item === "string" ? item : typeof item === "object" && item && "name" in item ? String(item.name) : ""))
    .filter(Boolean);
}

function runtimeFromDuration(duration?: string) {
  const match = duration?.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
  if (!match) return undefined;
  return Number(match[1] ?? 0) * 60 + Number(match[2] ?? 0);
}

function releasedForCinema(date?: string) {
  if (!date) return true;
  const release = new Date(`${date}T00:00:00+03:00`);
  if (Number.isNaN(release.getTime())) return true;
  const earliest = new Date();
  earliest.setDate(earliest.getDate() - 21);
  earliest.setHours(0, 0, 0, 0);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() + 1);
  cutoff.setHours(23, 59, 59, 999);
  return release >= earliest && release <= cutoff;
}

async function paribuNowPlaying(limit = 24): Promise<CinemaListing[]> {
  try {
    const response = await fetch("https://www.paribucineverse.com/vizyondakiler", {
      next: { revalidate: 60 * 60 * 2 },
      headers: { "user-agent": "CineScopeTR/1.0" }
    });
    if (!response.ok) return [];
    const html = await response.text();
    const scripts = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    const seen = new Set<string>();
    const listings: CinemaListing[] = [];

    for (const script of scripts) {
      try {
        const data = JSON.parse(String(script[1] ?? "").trim()) as {
          mainEntity?: { itemListElement?: Array<{ item?: Record<string, unknown> }> };
        };
        for (const element of data.mainEntity?.itemListElement ?? []) {
          const item = element.item;
          if (!item || item["@type"] !== "Movie") continue;
          const title = decodeHtml(String(item.name ?? ""));
          const url = new URL(String(item.url ?? "/vizyondakiler"), "https://www.paribucineverse.com").toString();
          const releaseDate = typeof item.datePublished === "string" ? item.datePublished : undefined;
          const key = title.toLocaleLowerCase("tr");
          if (!title || seen.has(key) || !releasedForCinema(releaseDate)) continue;
          seen.add(key);
          listings.push({
            title,
            url,
            source: "paribu",
            image: typeof item.image === "string" ? item.image : undefined,
            description: typeof item.description === "string" ? decodeHtml(item.description.replace(/<[^>]+>/g, "")) : undefined,
            genre: typeof item.genre === "string" ? item.genre : undefined,
            releaseDate,
            runtime: runtimeFromDuration(typeof item.duration === "string" ? item.duration : undefined),
            director: namesFromSchema(item.director)[0],
            cast: namesFromSchema(item.actor).slice(0, 5)
          });
        }
      } catch {
        continue;
      }
    }

    return listings.slice(0, limit);
  } catch {
    return [];
  }
}

async function biletinialNowPlaying(limit = 18): Promise<CinemaListing[]> {
  try {
    const response = await fetch("https://biletinial.com/tr-tr/sinema", {
      next: { revalidate: 60 * 60 * 3 },
      headers: { "user-agent": "CineScopeTR/1.0" }
    });
    if (!response.ok) return [];
    const html = await response.text();
    const matches = [...html.matchAll(/<h3[^>]*>\s*<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>\s*<\/h3>/gi)];
    const seen = new Set<string>();
    return matches
      .map((match) => ({
        title: decodeHtml(String(match[2] ?? "").replace(/<[^>]+>/g, "")),
        url: new URL(String(match[1] ?? "/tr-tr/sinema"), "https://biletinial.com").toString(),
        source: "biletinial" as const
      }))
      .filter((item) => {
        const key = item.title.toLocaleLowerCase("tr");
        if (!item.title || seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, limit);
  } catch {
    return [];
  }
}

function mediaFromCinemaListing(listing: CinemaListing): HydratedMediaItem {
  const year = Number((listing.releaseDate ?? "0").slice(0, 4)) || new Date().getFullYear();
  const genre = listing.genre ? [listing.genre] : ["Vizyonda"];
  const image = listing.image || "/placeholder-poster.jpg";

  return {
    slug: `sinema-${slugify(listing.title)}`,
    title: listing.title,
    originalTitle: listing.title,
    type: "movie",
    poster: image,
    backdrop: image,
    year,
    runtime: listing.runtime ?? 105,
    country: "Türkiye vizyon",
    language: "TR",
    genres: genre,
    platforms: ["Sinema"],
    providerLogos: [],
    rating: 7.2,
    editorRating: 7.6,
    ageRating: "13+",
    summary: listing.description || `${listing.title} şu anda sinemalarda. Bilet, salon ve format seçeneklerini film detayından kontrol edebilirsin.`,
    longDescription: listing.description || `${listing.title} için vizyon bilgileri, bilet bağlantıları, yakın salonlar ve özel format seçenekleri tek sayfada toplanır.`,
    director: listing.director || "Yönetmen bilgisi bekleniyor",
    writers: [],
    cast: listing.cast ?? [],
    characters: [],
    castProfiles: [],
    awards: [],
    trailerUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${listing.title} fragman`)}`,
    ticketUrl: listing.url,
    familyFriendly: genre.some((item) => ["Aile", "Animasyon"].includes(item)),
    childFriendly: genre.includes("Animasyon"),
    hasPostCreditScene: false,
    contentLevels: { violence: 2, horror: genre.includes("Korku") ? 3 : 1, sexuality: 1, profanity: 1 },
    imageLicense: "Vizyon görseli sinema satış sayfasındaki herkese açık film verisinden eşlendi."
  };
}

async function hydrateCinemaListings(listings: CinemaListing[]) {
  const settled = await Promise.allSettled(
    listings.map(async (listing) => {
      if (listing.source === "paribu") return mediaFromCinemaListing(listing);
      const result = await searchTmdb(listing.title);
      const movie = result.results.find((item) => item.media_type === "movie" || item.title);
      if (!movie?.id) return mediaFromCinemaListing(listing);
      const hydrated = await movieFromTmdb(movie.id);
      return { ...hydrated, ticketUrl: listing.url };
    })
  );

  const items: HydratedMediaItem[] = [];
  for (const result of settled) {
    if (result.status === "fulfilled" && result.value) items.push(result.value);
  }
  return items.filter((item, index, list) => list.findIndex((candidate) => candidate.slug === item.slug) === index);
}

async function hydrateShows(ids: number[]) {
  const settled = await Promise.allSettled(ids.map((id) => tvFromTmdb(id)));
  return settled
    .filter((result): result is PromiseFulfilledResult<HydratedMediaItem> => result.status === "fulfilled")
    .map((result) => result.value);
}

function pickByIds(items: HydratedMediaItem[], ids: number[]) {
  const map = new Map(items.map((item) => [item.tmdbId, item]));
  return ids.map((id) => map.get(id)).filter((item): item is HydratedMediaItem => Boolean(item));
}

async function movieFromTmdb(id: number): Promise<HydratedMediaItem> {
  const [detail, providers] = await Promise.all([
    tmdbFetch<TmdbMovieDetail>(`/movie/${id}`, { append_to_response: "credits,videos" }),
    providerService.getMovieProviders(id, "TR").catch(() => [])
  ]);
  const year = Number((detail.release_date ?? "0").slice(0, 4)) || 0;
  const title = detail.title;
  const cast = peopleNames(detail.credits?.cast);
  const isFutureCinema = year >= new Date().getFullYear();
  const providerNames = platforms(providers);

  return {
    tmdbId: id,
    slug: slugWithId(detail.original_title || detail.title, id),
    title,
    originalTitle: detail.original_title,
    type: "movie",
    poster: poster(detail.poster_path),
    backdrop: backdrop(detail.backdrop_path),
    year,
    runtime: detail.runtime ?? 0,
    country: detail.origin_country?.join(", ") || "Ülke bilgisi yok",
    language: detail.original_language?.toUpperCase() || "Dil bilgisi yok",
    genres: detail.genres?.map((genre) => genre.name) ?? [],
    platforms: providerNames.length ? providerNames : isFutureCinema ? ["Sinema"] : [],
    providerLogos: providers.length ? providers : providerInfosForNames(providerNames),
    rating: Number((detail.vote_average ?? 0).toFixed(1)),
    editorRating: Number(Math.min(9.6, (detail.vote_average ?? 7) + 0.4).toFixed(1)),
    ageRating: "13+",
    summary: spotlightSummary(id, title, detail.overview),
    longDescription: spotlightSummary(id, title, detail.overview),
    director: director(detail.credits?.crew),
    writers: writers(detail.credits?.crew),
    cast,
    characters: (detail.credits?.cast ?? []).slice(0, 4).map((member) => member.character || "Karakter"),
    castProfiles: castProfiles(detail.credits?.cast),
    awards: awardMap[id] ?? [],
    trailerUrl: trailerUrl(detail.videos),
    ticketUrl: isFutureCinema ? "https://www.paribucineverse.com/vizyondakiler" : undefined,
    familyFriendly: detail.genres?.some((genre) => ["Aile", "Animasyon"].includes(genre.name)) ?? false,
    childFriendly: detail.genres?.some((genre) => genre.name === "Animasyon") ?? false,
    hasPostCreditScene: false,
    contentLevels: { violence: 2, horror: 1, sexuality: 1, profanity: 1 },
    imageLicense: "Görsel ve içerik bilgisi doğrulanmış katalog kaynağından eşlendi."
  };
}

async function tvFromTmdb(id: number): Promise<HydratedMediaItem> {
  const [detail, providers] = await Promise.all([
    tmdbFetch<TmdbTvDetail>(`/tv/${id}`, { append_to_response: "credits,videos" }),
    providerService.getTvProviders(id, "TR").catch(() => [])
  ]);
  const title = detail.name;
  const cast = peopleNames(detail.credits?.cast);
  const year = Number((detail.first_air_date ?? "0").slice(0, 4)) || 0;

  return {
    tmdbId: id,
    slug: slugWithId(detail.original_name || detail.name, id),
    title,
    originalTitle: detail.original_name,
    type: "series",
    poster: poster(detail.poster_path),
    backdrop: backdrop(detail.backdrop_path),
    year,
    runtime: detail.episode_run_time?.[0] ?? 45,
    country: detail.origin_country?.join(", ") || "Ülke bilgisi yok",
    language: detail.original_language?.toUpperCase() || "Dil bilgisi yok",
    genres: detail.genres?.map((genre) => genre.name) ?? [],
    platforms: platforms(providers),
    providerLogos: providers,
    rating: Number((detail.vote_average ?? 0).toFixed(1)),
    editorRating: Number(Math.min(9.6, (detail.vote_average ?? 7) + 0.3).toFixed(1)),
    ageRating: "13+",
    summary: fallbackText(title, detail.overview),
    longDescription: fallbackText(title, detail.overview),
    director: detail.created_by?.map((creator) => creator.name).join(", ") || "Showrunner bilgisi",
    writers: detail.created_by?.map((creator) => creator.name) ?? [],
    cast,
    characters: (detail.credits?.cast ?? []).slice(0, 4).map((member) => member.character || "Karakter"),
    castProfiles: castProfiles(detail.credits?.cast),
    awards: awardMap[id] ?? [],
    trailerUrl: trailerUrl(detail.videos),
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 2, horror: 2, sexuality: 1, profanity: 1 },
    imageLicense: "Görsel ve içerik bilgisi doğrulanmış katalog kaynağından eşlendi."
  };
}

export async function getHomeContent() {
  if (!process.env.TMDB_API_KEY && !process.env.TMDB_API_READ_ACCESS_TOKEN) {
    return fallbackHomeContent();
  }

  try {
    const [
      paribuListings,
      biletinialListings,
      nowPlaying,
      popularMovies,
      topRatedMovies,
      upcomingMovies,
      futureMovies,
      trendingMovies,
      popularShows,
      trendingShows,
      upcomingShows
    ] = await Promise.all([
      paribuNowPlaying(),
      biletinialNowPlaying(),
      tmdbList("/movie/now_playing"),
      tmdbList("/movie/popular"),
      tmdbList("/movie/top_rated"),
      tmdbList("/movie/upcoming"),
      tmdbList("/discover/movie", {
        sort_by: "popularity.desc",
        include_adult: "false",
        region: "TR",
        "primary_release_date.gte": todayIso(),
        "vote_count.gte": "10"
      }),
      tmdbList("/trending/movie/week", { region: "TR" }),
      tmdbList("/tv/popular"),
      tmdbList("/trending/tv/week", { region: "TR" }),
      tmdbList("/discover/tv", {
        sort_by: "first_air_date.asc",
        include_adult: "false",
        "first_air_date.gte": todayIso(),
        "vote_count.gte": "5"
      })
    ]);
    const cinemaListings = paribuListings.length ? paribuListings : biletinialListings;

    const nowPlayingIds = idsFromList(nowPlaying, 8);
    const popularMovieIds = idsFromList(popularMovies.filter(alreadyReleased), 12);
    const editorPickIds = idsFromList(topRatedMovies, 8);
    const upcomingMovieIds = idsFromList([...upcomingMovies, ...futureMovies], 12);
    const trendingMovieIds = idsFromList(trendingMovies.filter(alreadyReleased), 10);
    const popularShowIds = idsFromList(popularShows.filter(alreadyReleased), 8);
    const trendingShowIds = idsFromList(trendingShows.filter(alreadyReleased), 8);
    const upcomingShowIds = idsFromList(upcomingShows, 8);

    const [cinemaMovies, movies, shows] = await Promise.all([
      hydrateCinemaListings(cinemaListings),
      hydrateMovies(uniqueIds(spotlightMovieIds, nowPlayingIds, upcomingMovieIds, popularMovieIds, editorPickIds, trendingMovieIds, homeMovieIds).slice(0, 40)),
      hydrateShows(uniqueIds(spotlightTvIds, popularShowIds, trendingShowIds, upcomingShowIds, homeTvIds).slice(0, 28))
    ]);

    const leadMovies = pickByIds(movies, spotlightMovieIds).slice(0, 1);
    const spotlightShows = pickByIds(shows, uniqueIds(spotlightTvIds, trendingShowIds, popularShowIds)).slice(0, 7);
    const currentYear = new Date().getFullYear();
    const heroSlides = [
      ...leadMovies,
      ...spotlightShows,
      ...pickByIds(movies, uniqueIds(upcomingMovieIds, trendingMovieIds)).slice(0, 3),
      ...pickByIds(shows, uniqueIds(upcomingShowIds, trendingShowIds)).slice(0, 3)
    ]
      .filter((item, index, list) => list.findIndex((candidate) => candidate.slug === item.slug) === index)
      .filter((item) => item.type === "series" || item.year >= currentYear - 1)
      .slice(0, 10);
    const nowPlayingItems = cinemaMovies.length ? cinemaMovies.slice(0, 12) : pickByIds(movies, nowPlayingIds).slice(0, 10);
    const releasedPopular = pickByIds(movies, uniqueIds(popularMovieIds, trendingMovieIds, editorPickIds)).filter((item) => item.year < currentYear);
    const popular = [...nowPlayingItems.slice(0, 4), ...releasedPopular]
      .filter((item, index, list) => list.findIndex((candidate) => candidate.slug === item.slug) === index)
      .slice(0, 10);
    const editorPicks = pickByIds(movies, editorPickIds).slice(0, 6);
    const upcoming = pickByIds(movies, upcomingMovieIds).slice(0, 10);
    const trending = [
      ...spotlightShows,
      ...leadMovies,
      ...nowPlayingItems.slice(0, 4),
      ...pickByIds(movies, uniqueIds(trendingMovieIds, popularMovieIds)).filter((item) => item.year < currentYear),
      ...pickByIds(shows, uniqueIds(trendingShowIds, popularShowIds)).slice(0, 6)
    ]
      .filter((item, index, list) => list.findIndex((candidate) => candidate.slug === item.slug) === index)
      .slice(0, 14);
    const showItems = pickByIds(shows, uniqueIds(spotlightTvIds, popularShowIds, trendingShowIds)).slice(0, 12);
    const upcomingSeries = pickByIds(shows, upcomingShowIds).slice(0, 8);

    return {
      hero: heroSlides[0] ?? popular[0] ?? movies[0],
      heroSlides: heroSlides.length ? heroSlides : movies.slice(0, 5),
      nowPlaying: nowPlayingItems.length ? nowPlayingItems : heroSlides,
      popular: popular.length ? popular : movies.slice(0, 10),
      editorPicks: editorPicks.length ? editorPicks : movies.slice(10, 16),
      upcoming: upcoming.length ? upcoming : movies.slice(16, 24),
      upcomingSeries: upcomingSeries.length ? upcomingSeries : shows.slice(10, 18),
      series: showItems.length ? showItems : shows.slice(0, 10),
      trending: trending.length ? trending : movies.slice(0, 10),
      all: [...movies, ...shows]
    };
  } catch {
    return fallbackHomeContent();
  }
}

export async function getMovieBySlugOrFallback(slug: string) {
  const fallback = findStaticMedia(slug) ?? findMedia(slug);
  if (!process.env.TMDB_API_KEY && !process.env.TMDB_API_READ_ACCESS_TOKEN) return fallback;

  if (slug.startsWith("sinema-")) {
    const listings = await paribuNowPlaying().then((items) => (items.length ? items : biletinialNowPlaying())).catch(() => []);
    const cinemaItem = (await hydrateCinemaListings(listings)).find((item) => item.slug === slug);
    if (cinemaItem) return cinemaItem;
  }

  const id = idFromSlug(slug) ?? knownMovieSlugs[slug];

  if (!id) return fallback;
  try {
    return await movieFromTmdb(id);
  } catch {
    return fallback;
  }
}

export async function getTvBySlugOrFallback(slug: string) {
  const fallback = findStaticMedia(slug) ?? findMedia(slug);
  if (!process.env.TMDB_API_KEY && !process.env.TMDB_API_READ_ACCESS_TOKEN) return fallback;

  const id = idFromSlug(slug) ?? knownTvSlugs[slug];

  if (!id) return fallback;
  try {
    return await tvFromTmdb(id);
  } catch {
    return fallback;
  }
}
