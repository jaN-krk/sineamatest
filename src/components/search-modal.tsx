"use client";

import { Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { allMovies, series } from "@/lib/demo-data";

type SearchResult = {
  id: number | string;
  title: string;
  year: number | null;
  type: "movie" | "series";
  href: string;
  poster?: string | null;
  rating?: number;
};

function normalize(value: string) {
  return value
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\u0131/g, "i")
    .replace(/\u011f/g, "g")
    .replace(/\u00fc/g, "u")
    .replace(/\u015f/g, "s")
    .replace(/\u00f6/g, "o")
    .replace(/\u00e7/g, "c");
}

export function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [remoteResults, setRemoteResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const localResults = useMemo(() => {
    const q = normalize(query.trim());
    if (q.length < 2) return [];
    return [...allMovies, ...series]
      .filter((item) => normalize(`${item.title} ${item.originalTitle} ${item.genres.join(" ")}`).includes(q))
      .slice(0, 8)
      .map((item) => ({
        id: item.slug,
        title: item.title,
        year: item.year,
        type: item.type === "series" ? "series" : "movie",
        href: item.type === "series" ? `/dizi/${item.slug}` : `/film/${item.slug}`,
        poster: item.poster,
        rating: item.rating
      }));
  }, [query]);

  const results = remoteResults.length ? remoteResults : localResults;

  async function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    if (q.length < 2) return;
    setLoading(true);
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = (await response.json()) as { results?: SearchResult[] };
      setRemoteResults(data.results ?? []);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Ara"
        title="Ara"
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/10 active:scale-95"
      >
        <Search className="h-5 w-5" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[130]">
          <button
            type="button"
            aria-label="Aramay\u0131 kapat"
            className="absolute inset-0 bg-black/62 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-1/2 top-16 w-[calc(100vw-2rem)] max-w-2xl -translate-x-1/2 overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.24)]">
            <form onSubmit={submitSearch} className="flex items-center gap-2 border-b border-black/10 p-4">
              <Input
                autoFocus
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setRemoteResults([]);
                }}
                placeholder="Film, dizi, anime ara..."
                className="h-12 rounded-[14px] border-black/10 bg-[#F5F5F5] text-[#111111] placeholder:text-[#777777]"
              />
              <Button type="submit" className="h-12 rounded-[14px]" disabled={loading}>
                <Search className="h-4 w-4" />
                Ara
              </Button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Kapat"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[#111111] hover:bg-[#F3F3F3]"
              >
                <X className="h-5 w-5" />
              </button>
            </form>
            <div className="max-h-[440px] overflow-y-auto p-3">
              {results.map((item) => (
                <Link
                  key={`${item.type}-${item.id}`}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="grid grid-cols-[48px_1fr_auto] items-center gap-3 rounded-[16px] p-2 transition hover:bg-[#F5F5F5]"
                >
                  <span className="relative h-16 w-12 overflow-hidden rounded-[10px] bg-muted">
                    {item.poster ? <Image src={item.poster} alt={`${item.title} afi\u015fi`} fill sizes="48px" className="object-cover" /> : null}
                  </span>
                  <span>
                    <span className="block text-sm font-black text-[#111111]">{item.title}</span>
                    <span className="mt-1 block text-xs text-[#555555]">
                      {item.type === "series" ? "Dizi" : "Film"} {item.year ? `\u00b7 ${item.year}` : ""}
                    </span>
                  </span>
                  <span className="text-xs font-bold text-primary">{item.rating ? item.rating.toFixed(1) : ""}</span>
                </Link>
              ))}
              {query.length > 1 && results.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#555555]">
                  {loading ? "Aran\u0131yor..." : "Sonu\u00e7 bulunamad\u0131."}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
