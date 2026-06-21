"use client";

import { Brain, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { MovieCard } from "@/components/movie-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { allMovies, series, type MediaItem } from "@/lib/demo-data";

function normalize(value: string) {
  return value
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function tokens(value: string) {
  return normalize(value)
    .split(/[^a-z0-9ğüşöçıİ]+/i)
    .filter((token) => token.length > 2);
}

function textOf(item: MediaItem) {
  return normalize(
    [
      item.title,
      item.originalTitle,
      item.summary,
      item.longDescription,
      item.director,
      item.genres.join(" "),
      item.platforms.join(" "),
      item.cast.join(" ")
    ].join(" ")
  );
}

function recommend(query: string, catalog: MediaItem[]) {
  const q = normalize(query.trim());
  if (!q) return catalog.slice().sort((a, b) => b.rating - a.rating).slice(0, 6);

  const queryTokens = tokens(query);
  const liked = catalog.filter((item) => {
    const title = normalize(item.title);
    const originalTitle = normalize(item.originalTitle);
    return q.includes(title) || q.includes(originalTitle) || title.includes(q);
  });

  const likedGenres = new Set(liked.flatMap((item) => item.genres.map(normalize)));
  const likedCast = new Set(liked.flatMap((item) => item.cast.map(normalize)));
  const wantsSeries = q.includes("dizi") || q.includes("sezon") || q.includes("bolum");
  const wantsMovie = q.includes("film") || q.includes("sinema");
  const wantsNew = q.includes("yeni") || q.includes("son") || q.includes("2024") || q.includes("2025") || q.includes("2026");
  const wantsFamily = q.includes("aile") || q.includes("cocuk") || q.includes("çocuk");

  return catalog
    .map((item) => {
      const haystack = textOf(item);
      let score = item.rating * 2 + item.editorRating;

      if (liked.some((likedItem) => likedItem.slug === item.slug)) score -= 120;
      for (const genre of item.genres.map(normalize)) {
        if (likedGenres.has(genre)) score += 24;
        if (q.includes(genre)) score += 20;
      }
      for (const member of item.cast.map(normalize)) {
        if (likedCast.has(member)) score += 8;
      }
      for (const token of queryTokens) {
        if (haystack.includes(token)) score += 5;
      }
      if (wantsSeries && item.type === "series") score += 18;
      if (wantsMovie && item.type === "movie") score += 12;
      if (wantsNew && item.year >= 2024) score += 18;
      if (wantsFamily && item.familyFriendly) score += 20;

      return { item, score };
    })
    .filter(({ score }) => score > 12)
    .sort((a, b) => b.score - a.score || b.item.rating - a.item.rating)
    .slice(0, 6)
    .map(({ item }) => item);
}

export function RecommendationSearch({ items = [] }: { items?: MediaItem[] }) {
  const catalog = useMemo(() => (items.length ? items : [...allMovies, ...series]), [items]);
  const [query, setQuery] = useState("Interstellar sevdim, zihin açan bilim kurgu öner");
  const [submitted, setSubmitted] = useState(query);
  const results = useMemo(() => recommend(submitted, catalog), [catalog, submitted]);

  return (
    <section id="akilli-oneri" className="premium-shell scroll-mt-28 py-10">
      <div className="overflow-hidden rounded-[24px] border border-black/5 bg-white shadow-[0_18px_55px_rgba(17,17,17,0.08)] dark:border-white/10 dark:bg-[#0B0B0B]">
        <div className="grid gap-6 p-5 md:grid-cols-[0.95fr_1.05fr] md:p-8">
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 text-sm font-bold text-primary">
              <Brain className="h-4 w-4" />
              Akıllı öneri
            </div>
            <h2 className="mt-4 max-w-xl text-[34px] font-black leading-tight tracking-[-0.04em] text-[#111111] dark:text-white">
              Sevdiğin yapımı yaz, zevkine en yakın filmi veya diziyi bul.
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-7 text-[#555555] dark:text-white/62">
              Öneriler; yazdığın film, favorilerin, tür, oyuncu, platform, puan, güncellik ve izleme niyeti sinyalleriyle canlı katalog içinde sıralanır.
            </p>
            <form
              className="mt-6 grid gap-3 md:grid-cols-[1fr_auto]"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(query);
              }}
            >
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-12 rounded-[14px] border-black/10 bg-[#F5F5F5] text-[#111111] placeholder:text-[#555555] dark:border-white/10 dark:bg-white/8 dark:text-white"
                placeholder="Örn: Dark sevdim, gizemli ve karanlık dizi istiyorum"
              />
              <Button type="submit" className="h-12 rounded-[14px]">
                <Search className="h-4 w-4" />
                Öner
              </Button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {results.map((item) => (
              <MovieCard key={item.slug} item={item} compact />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
