import { promises as fs } from "fs";
import path from "path";
import type { MediaType, WatchStatus } from "@prisma/client";
import type { MediaItem } from "@/lib/demo-data";
import { allMovies, findMedia, series } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";
import { sanitizeUserText } from "@/lib/security";

export type MediaSnapshot = MediaItem;

export type StoredComment = {
  id: string;
  userId: string | null;
  userName?: string | null;
  mediaSlug: string;
  mediaTitle?: string | null;
  body: string;
  type: string;
  title?: string | null;
  rating?: number | null;
  spoiler: boolean;
  approved: boolean;
  likes: number;
  createdAt: string;
};

type LocalAction = {
  userId: string;
  mediaSlug: string;
  kind: "favorite" | "watched" | "watch_later";
  media: MediaSnapshot;
  createdAt: string;
};

type LocalRating = {
  userId: string;
  mediaSlug: string;
  media: MediaSnapshot;
  score: number;
  createdAt: string;
};

type LocalPageView = {
  id: string;
  path: string;
  mediaSlug?: string;
  userId?: string | null;
  createdAt: string;
};

type LocalStore = {
  actions: LocalAction[];
  ratings: LocalRating[];
  comments: StoredComment[];
  pageViews: LocalPageView[];
};

export type ActivityState = {
  favorite: boolean;
  watched: boolean;
  watchLater: boolean;
  rating: number | null;
};

export type UserActivity = {
  favorites: MediaSnapshot[];
  watched: MediaSnapshot[];
  watchLater: MediaSnapshot[];
  ratings: LocalRating[];
  comments: StoredComment[];
};

const storePath = path.join(process.cwd(), ".local-activity.json");
const localUsersPath = path.join(process.cwd(), ".local-users.json");
const catalog = [...allMovies, ...series];

function emptyStore(): LocalStore {
  return { actions: [], ratings: [], comments: [], pageViews: [] };
}

async function readStore(): Promise<LocalStore> {
  try {
    const raw = await fs.readFile(storePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalStore>;
    return {
      actions: parsed.actions ?? [],
      ratings: parsed.ratings ?? [],
      comments: parsed.comments ?? [],
      pageViews: parsed.pageViews ?? []
    };
  } catch {
    return emptyStore();
  }
}

async function writeStore(store: LocalStore) {
  await fs.writeFile(storePath, JSON.stringify(store, null, 2), "utf8");
}

function mediaTypeOf(media: MediaSnapshot): MediaType {
  if (media.type === "series") return "series";
  if (media.type === "anime") return "anime";
  if (media.type === "documentary") return "documentary";
  return "movie";
}

function snapshotFromDb(movie: {
  slug: string;
  title: string;
  originalTitle: string | null;
  mediaType: MediaType;
  posterUrl: string;
  backdropUrl: string;
  releaseYear: number;
  runtimeMinutes: number | null;
  country: string;
  language: string;
  ageRating: string;
  platformInfo: string | null;
  ticketUrl: string | null;
  userScore: number;
  editorScore: number;
  shortDescription: string;
  longDescription: string;
  hasPostCreditScene: boolean;
  familyFriendly: boolean;
  childFriendly: boolean;
  violenceLevel: number;
  horrorLevel: number;
  sexualityLevel: number;
  profanityLevel: number;
}): MediaSnapshot {
  const fallback = findMedia(movie.slug);
  return {
    slug: movie.slug,
    title: movie.title,
    originalTitle: movie.originalTitle ?? movie.title,
    type: movie.mediaType === "series" ? "series" : movie.mediaType === "anime" ? "anime" : movie.mediaType === "documentary" ? "documentary" : "movie",
    poster: movie.posterUrl,
    backdrop: movie.backdropUrl,
    year: movie.releaseYear,
    runtime: movie.runtimeMinutes ?? fallback?.runtime ?? 0,
    country: movie.country,
    language: movie.language,
    genres: fallback?.genres ?? [],
    platforms: movie.platformInfo ? movie.platformInfo.split(",").map((item) => item.trim()).filter(Boolean) : fallback?.platforms ?? [],
    ticketUrl: movie.ticketUrl,
    rating: movie.userScore || fallback?.rating || 0,
    editorRating: movie.editorScore || fallback?.editorRating || 0,
    ageRating: movie.ageRating,
    summary: movie.shortDescription,
    longDescription: movie.longDescription,
    director: fallback?.director ?? "Yonetmen bilgisi",
    writers: fallback?.writers ?? [],
    cast: fallback?.cast ?? [],
    characters: fallback?.characters ?? [],
    castProfiles: fallback?.castProfiles ?? [],
    awards: fallback?.awards ?? [],
    trailerUrl: fallback?.trailerUrl ?? "https://www.youtube.com",
    familyFriendly: movie.familyFriendly,
    childFriendly: movie.childFriendly,
    hasPostCreditScene: movie.hasPostCreditScene,
    contentLevels: {
      violence: movie.violenceLevel,
      horror: movie.horrorLevel,
      sexuality: movie.sexualityLevel,
      profanity: movie.profanityLevel
    },
    imageLicense: fallback?.imageLicense ?? "Kullanıcı aktivitesi için kaydedilmiş içerik snapshot'ı."
  };
}

function normalizeMedia(media: MediaSnapshot): MediaSnapshot {
  return {
    ...media,
    ticketUrl: media.ticketUrl ?? null,
    platforms: media.platforms ?? [],
    genres: media.genres ?? [],
    cast: media.cast ?? [],
    writers: media.writers ?? [],
    characters: media.characters ?? [],
    castProfiles: media.castProfiles ?? [],
    awards: media.awards ?? []
  };
}

async function ensureMovie(media: MediaSnapshot) {
  const item = normalizeMedia(media);
  return prisma.movie.upsert({
    where: { slug: item.slug },
    update: {
      title: item.title,
      originalTitle: item.originalTitle,
      shortDescription: item.summary || item.title,
      longDescription: item.longDescription || item.summary || item.title,
      posterUrl: item.poster,
      backdropUrl: item.backdrop,
      releaseYear: item.year || new Date().getFullYear(),
      runtimeMinutes: item.runtime || 0,
      country: item.country || "Bilinmiyor",
      language: item.language || "Bilinmiyor",
      ageRating: item.ageRating || "13+",
      platformInfo: item.platforms.join(", "),
      ticketUrl: item.ticketUrl ?? undefined,
      userScore: item.rating || 0,
      editorScore: item.editorRating || item.rating || 0,
      mediaType: mediaTypeOf(item),
      hasPostCreditScene: item.hasPostCreditScene,
      familyFriendly: item.familyFriendly,
      childFriendly: item.childFriendly,
      violenceLevel: item.contentLevels.violence,
      horrorLevel: item.contentLevels.horror,
      sexualityLevel: item.contentLevels.sexuality,
      profanityLevel: item.contentLevels.profanity,
      imageLicense: item.imageLicense
    },
    create: {
      slug: item.slug,
      title: item.title,
      originalTitle: item.originalTitle,
      shortDescription: item.summary || item.title,
      longDescription: item.longDescription || item.summary || item.title,
      posterUrl: item.poster,
      backdropUrl: item.backdrop,
      releaseYear: item.year || new Date().getFullYear(),
      runtimeMinutes: item.runtime || 0,
      country: item.country || "Bilinmiyor",
      language: item.language || "Bilinmiyor",
      ageRating: item.ageRating || "13+",
      platformInfo: item.platforms.join(", "),
      ticketUrl: item.ticketUrl ?? undefined,
      userScore: item.rating || 0,
      editorScore: item.editorRating || item.rating || 0,
      mediaType: mediaTypeOf(item),
      hasPostCreditScene: item.hasPostCreditScene,
      familyFriendly: item.familyFriendly,
      childFriendly: item.childFriendly,
      violenceLevel: item.contentLevels.violence,
      horrorLevel: item.contentLevels.horror,
      sexualityLevel: item.contentLevels.sexuality,
      profanityLevel: item.contentLevels.profanity,
      imageLicense: item.imageLicense
    }
  });
}

async function hasDb() {
  return Boolean(process.env.DATABASE_URL);
}

export async function getActivityState(userId: string, mediaSlug: string): Promise<ActivityState> {
  if (await hasDb()) {
    try {
      const movie = await prisma.movie.findUnique({ where: { slug: mediaSlug } });
      if (movie) {
        const [favorite, watched, watchLater, rating] = await Promise.all([
          prisma.favorite.findFirst({ where: { userId, movieId: movie.id } }),
          prisma.watchlist.findFirst({ where: { userId, movieId: movie.id, status: "watched" } }),
          prisma.watchlist.findFirst({ where: { userId, movieId: movie.id, status: "watch_later" } }),
          prisma.rating.findFirst({ where: { userId, movieId: movie.id } })
        ]);
        return { favorite: Boolean(favorite), watched: Boolean(watched), watchLater: Boolean(watchLater), rating: rating?.score ?? null };
      }
    } catch {
      // fall through to local fallback
    }
  }

  const store = await readStore();
  return {
    favorite: store.actions.some((item) => item.userId === userId && item.mediaSlug === mediaSlug && item.kind === "favorite"),
    watched: store.actions.some((item) => item.userId === userId && item.mediaSlug === mediaSlug && item.kind === "watched"),
    watchLater: store.actions.some((item) => item.userId === userId && item.mediaSlug === mediaSlug && item.kind === "watch_later"),
    rating: store.ratings.find((item) => item.userId === userId && item.mediaSlug === mediaSlug)?.score ?? null
  };
}

export async function toggleActivity(userId: string, kind: LocalAction["kind"], media: MediaSnapshot) {
  const item = normalizeMedia(media);
  if (await hasDb()) {
    try {
      const movie = await ensureMovie(item);
      if (kind === "favorite") {
        const existing = await prisma.favorite.findFirst({ where: { userId, movieId: movie.id } });
        if (existing) {
          await prisma.favorite.delete({ where: { id: existing.id } });
          return false;
        }
        await prisma.favorite.create({ data: { userId, movieId: movie.id } });
        return true;
      }
      const status = kind as WatchStatus;
      const existing = await prisma.watchlist.findFirst({ where: { userId, movieId: movie.id, status } });
      if (existing) {
        await prisma.watchlist.delete({ where: { id: existing.id } });
        return false;
      }
      await prisma.watchlist.create({ data: { userId, movieId: movie.id, status } });
      return true;
    } catch {
      // fall through to local fallback
    }
  }

  const store = await readStore();
  const exists = store.actions.some((entry) => entry.userId === userId && entry.mediaSlug === item.slug && entry.kind === kind);
  store.actions = exists
    ? store.actions.filter((entry) => !(entry.userId === userId && entry.mediaSlug === item.slug && entry.kind === kind))
    : [...store.actions, { userId, mediaSlug: item.slug, kind, media: item, createdAt: new Date().toISOString() }];
  await writeStore(store);
  return !exists;
}

export async function setRating(userId: string, media: MediaSnapshot, score: number) {
  const item = normalizeMedia(media);
  const cleanScore = Math.max(1, Math.min(10, Math.round(score)));

  if (await hasDb()) {
    try {
      const movie = await ensureMovie(item);
      await prisma.rating.upsert({
        where: { userId_movieId: { userId, movieId: movie.id } },
        update: { score: cleanScore },
        create: { userId, movieId: movie.id, score: cleanScore }
      });
      return cleanScore;
    } catch {
      // fall through to local fallback
    }
  }

  const store = await readStore();
  store.ratings = store.ratings.filter((entry) => !(entry.userId === userId && entry.mediaSlug === item.slug));
  store.ratings.push({ userId, mediaSlug: item.slug, media: item, score: cleanScore, createdAt: new Date().toISOString() });
  await writeStore(store);
  return cleanScore;
}

export async function getUserActivity(userId: string): Promise<UserActivity> {
  if (await hasDb()) {
    try {
      const [favorites, watchlists, ratings, comments] = await Promise.all([
        prisma.favorite.findMany({ where: { userId }, include: { movie: true }, orderBy: { createdAt: "desc" } }),
        prisma.watchlist.findMany({ where: { userId }, include: { movie: true }, orderBy: { createdAt: "desc" } }),
        prisma.rating.findMany({ where: { userId }, include: { movie: true }, orderBy: { createdAt: "desc" } }),
        prisma.comment.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 20 })
      ]);
      return {
        favorites: favorites.map((entry) => snapshotFromDb(entry.movie)),
        watched: watchlists.filter((entry) => entry.status === "watched").map((entry) => snapshotFromDb(entry.movie!)),
        watchLater: watchlists.filter((entry) => entry.status === "watch_later").map((entry) => snapshotFromDb(entry.movie!)),
        ratings: ratings.map((entry) => ({ userId, mediaSlug: entry.movie?.slug ?? "", media: entry.movie ? snapshotFromDb(entry.movie) : catalog[0], score: entry.score, createdAt: entry.createdAt.toISOString() })),
        comments: comments.map((entry) => ({
          id: entry.id,
          userId: entry.userId,
          mediaSlug: "",
          body: entry.body,
          type: entry.type,
          title: entry.title,
          rating: entry.rating,
          spoiler: entry.spoiler,
          approved: entry.approved,
          likes: entry.likes,
          createdAt: entry.createdAt.toISOString()
        }))
      };
    } catch {
      // fall through to local fallback
    }
  }

  const store = await readStore();
  const userActions = store.actions.filter((entry) => entry.userId === userId);
  return {
    favorites: userActions.filter((entry) => entry.kind === "favorite").map((entry) => entry.media),
    watched: userActions.filter((entry) => entry.kind === "watched").map((entry) => entry.media),
    watchLater: userActions.filter((entry) => entry.kind === "watch_later").map((entry) => entry.media),
    ratings: store.ratings.filter((entry) => entry.userId === userId),
    comments: store.comments.filter((entry) => entry.userId === userId)
  };
}

export async function createComment(input: {
  userId: string;
  userName?: string | null;
  media: MediaSnapshot;
  body: string;
  type: string;
  title?: string | null;
  rating?: number | null;
  spoiler: boolean;
}) {
  const media = normalizeMedia(input.media);
  const body = sanitizeUserText(input.body);
  const title = input.title ? sanitizeUserText(input.title) : null;
  const type = sanitizeUserText(input.type || "general");
  const rating = input.rating ? Math.max(1, Math.min(10, Math.round(input.rating))) : null;

  if (await hasDb()) {
    try {
      const movie = await ensureMovie(media);
      const comment = await prisma.comment.create({
        data: {
          userId: input.userId,
          movieId: movie.id,
          body,
          title,
          type,
          rating,
          spoiler: input.spoiler,
          approved: false
        }
      });
      return comment.id;
    } catch {
      // fall through to local fallback
    }
  }

  const store = await readStore();
  const comment: StoredComment = {
    id: `local-comment-${Date.now()}`,
    userId: input.userId,
    userName: input.userName,
    mediaSlug: media.slug,
    body,
    title,
    type,
    rating,
    spoiler: input.spoiler,
    approved: false,
    likes: 0,
    createdAt: new Date().toISOString()
  };
  store.comments.unshift(comment);
  await writeStore(store);
  return comment.id;
}

export async function getComments(mediaSlug: string, includePending = false) {
  if (await hasDb()) {
    try {
      const movie = await prisma.movie.findUnique({ where: { slug: mediaSlug } });
      if (!movie) return [];
      const comments = await prisma.comment.findMany({
        where: { movieId: movie.id, ...(includePending ? {} : { approved: true }) },
        include: { user: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
        take: 50
      });
      return comments.map((entry) => ({
        id: entry.id,
        userId: entry.userId,
        userName: entry.user?.name ?? "CineScope uyesi",
        mediaSlug,
        body: entry.body,
        type: entry.type,
        title: entry.title,
        rating: entry.rating,
        spoiler: entry.spoiler,
        approved: entry.approved,
        likes: entry.likes,
        createdAt: entry.createdAt.toISOString()
      }));
    } catch {
      // fall through to local fallback
    }
  }

  const store = await readStore();
  return store.comments.filter((entry) => entry.mediaSlug === mediaSlug && (includePending || entry.approved));
}

export async function getAllComments(includePending = true) {
  if (await hasDb()) {
    try {
      const comments = await prisma.comment.findMany({
        where: includePending ? {} : { approved: true },
        include: { user: { select: { name: true } }, movie: { select: { slug: true, title: true } } },
        orderBy: { createdAt: "desc" },
        take: 100
      });
      return comments.map((entry) => ({
        id: entry.id,
        userId: entry.userId,
        userName: entry.user?.name ?? "CineScope uyesi",
        mediaSlug: entry.movie?.slug ?? "unknown",
        mediaTitle: entry.movie?.title ?? "Bilinmeyen icerik",
        body: entry.body,
        type: entry.type,
        title: entry.title,
        rating: entry.rating,
        spoiler: entry.spoiler,
        approved: entry.approved,
        likes: entry.likes,
        createdAt: entry.createdAt.toISOString()
      }));
    } catch {
      // fall through to local fallback
    }
  }

  const store = await readStore();
  return store.comments
    .filter((entry) => includePending || entry.approved)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 100);
}

export async function setCommentApproval(commentId: string, approved: boolean) {
  if (await hasDb()) {
    try {
      await prisma.comment.update({
        where: { id: commentId },
        data: { approved }
      });
      return true;
    } catch {
      // fall through to local fallback
    }
  }

  const store = await readStore();
  const index = store.comments.findIndex((entry) => entry.id === commentId);
  if (index === -1) return false;
  store.comments[index] = { ...store.comments[index], approved };
  await writeStore(store);
  return true;
}

export async function trackPageView(input: { path: string; media?: MediaSnapshot; userId?: string | null; ipHash?: string | null; userAgent?: string | null }) {
  if (await hasDb()) {
    try {
      const movie = input.media ? await ensureMovie(input.media) : null;
      await prisma.pageView.create({
        data: {
          path: input.path,
          movieId: movie?.id,
          userId: input.userId ?? undefined,
          ipHash: input.ipHash ?? undefined,
          userAgent: input.userAgent ?? undefined
        }
      });
      return;
    } catch {
      // fall through to local fallback
    }
  }

  const store = await readStore();
  store.pageViews.push({
    id: `local-view-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    path: input.path,
    mediaSlug: input.media?.slug,
    userId: input.userId,
    createdAt: new Date().toISOString()
  });
  await writeStore(store);
}

export async function getAdminStats() {
  if (await hasDb()) {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const [movies, seriesCount, users, comments, pendingComments, favoritesToday, pageViews] = await Promise.all([
        prisma.movie.count({ where: { mediaType: { not: "series" } } }),
        prisma.movie.count({ where: { mediaType: "series" } }),
        prisma.user.count(),
        prisma.comment.count(),
        prisma.comment.count({ where: { approved: false } }),
        prisma.favorite.count({ where: { createdAt: { gte: today } } }),
        prisma.pageView.count()
      ]);
      return { movies, series: seriesCount, users, comments, pendingComments, favoritesToday, pageViews };
    } catch {
      // fall through to local fallback
    }
  }

  const store = await readStore();
  let localUserCount = 0;
  try {
    localUserCount = (JSON.parse(await fs.readFile(localUsersPath, "utf8")) as unknown[]).length;
  } catch {
    localUserCount = 0;
  }
  const savedMovies = new Map(store.actions.map((entry) => [entry.mediaSlug, entry.media]));
  const activeUsers = new Set([...store.actions.map((entry) => entry.userId), ...store.ratings.map((entry) => entry.userId), ...store.comments.map((entry) => entry.userId ?? "")].filter(Boolean)).size;
  return {
    movies: [...savedMovies.values()].filter((item) => item.type !== "series").length,
    series: [...savedMovies.values()].filter((item) => item.type === "series").length,
    users: Math.max(localUserCount, activeUsers),
    comments: store.comments.length,
    pendingComments: store.comments.filter((entry) => !entry.approved).length,
    favoritesToday: store.actions.filter((entry) => entry.kind === "favorite" && entry.createdAt.slice(0, 10) === new Date().toISOString().slice(0, 10)).length,
    pageViews: store.pageViews.length
  };
}

export function recommendationsFromActivity(activity: UserActivity, pool: MediaSnapshot[] = catalog) {
  const watched = new Set([...activity.watched, ...activity.watchLater].map((item) => item.slug));
  const favoriteGenres = new Set(activity.favorites.flatMap((item) => item.genres));
  const favoriteCast = new Set(activity.favorites.flatMap((item) => item.cast));
  return pool
    .filter((item) => !watched.has(item.slug))
    .map((item) => {
      const genreScore = item.genres.filter((genre) => favoriteGenres.has(genre)).length * 10;
      const castScore = item.cast.filter((name) => favoriteCast.has(name)).length * 6;
      const score = genreScore + castScore + item.rating + (item.year >= 2020 ? 2 : 0);
      const reason =
        genreScore > 0
          ? `${item.genres.find((genre) => favoriteGenres.has(genre))} türünü sık seçtiğin için önerildi.`
          : castScore > 0
            ? "Favorilerindeki oyuncularla benzerlik taşıdığı için önerildi."
            : "Yüksek puanı, popülerliği ve genel izleyici ilgisi nedeniyle önerildi.";
      return { item, score, reason };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}

