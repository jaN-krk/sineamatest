"use client";

import { SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { MovieCard } from "@/components/movie-card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import type { MediaItem } from "@/lib/demo-data";

export function CatalogExplorer({ items }: { items: MediaItem[] }) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("Tümü");
  const genres = ["Tümü", ...Array.from(new Set(items.flatMap((item) => item.genres))).slice(0, 10)];

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter((item) => {
      const matchesGenre = genre === "Tümü" || item.genres.includes(genre);
      const matchesQuery = `${item.title} ${item.originalTitle} ${item.cast.join(" ")}`
        .toLowerCase()
        .includes(q);
      return matchesGenre && matchesQuery;
    });
  }, [genre, items, query]);

  return (
    <section className="container py-8">
      <div className="mb-5 grid gap-3 rounded-lg border bg-card p-4 shadow-sm md:grid-cols-[1fr_auto]">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Film, dizi, oyuncu veya yönetmen ara..."
        />
        <div className="flex items-center gap-2 overflow-x-auto">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-primary" />
          {genres.map((item) => (
            <button key={item} type="button" onClick={() => setGenre(item)}>
              <Badge variant={genre === item ? "default" : "outline"}>{item}</Badge>
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {filtered.map((item) => (
          <MovieCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}
