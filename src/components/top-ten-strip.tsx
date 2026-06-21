"use client";

import { ChevronLeft, ChevronRight, Play, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { MediaItem } from "@/lib/demo-data";
import { formatMinutes } from "@/lib/utils";

export function TopTenStrip({ items }: { items: MediaItem[] }) {
  const top = items.slice(0, 10);
  const railRef = useRef<HTMLDivElement>(null);
  if (!top.length) return null;

  function scroll(direction: -1 | 1) {
    const amount = typeof window !== "undefined" && window.innerWidth < 768 ? 236 : 430;
    railRef.current?.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  return (
    <section className="premium-shell py-9">
      <div className="overflow-hidden rounded-[30px] bg-[#111111] p-4 text-white shadow-[0_28px_80px_rgba(17,17,17,0.18)] md:p-5">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-[25px] font-black tracking-[-0.04em] md:text-[28px]">Top 10 Film ve Dizi</h2>
            <p className="mt-1 text-sm font-semibold text-white/58">Bu hafta gundemde olan, en cok aranan yapimlar</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Top 10 geri"
              onClick={() => scroll(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/8 text-white transition active:scale-95 hover:bg-primary"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Top 10 ileri"
              onClick={() => scroll(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/8 text-white transition active:scale-95 hover:bg-primary"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div ref={railRef} className="flex snap-x gap-3 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] md:gap-4">
          {top.map((item, index) => {
            const href = item.type === "series" ? `/dizi/${item.slug}` : `/film/${item.slug}`;
            return (
              <Link
                key={item.slug}
                href={href}
                className="group relative min-w-[210px] snap-start overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.045] shadow-[0_18px_42px_rgba(0,0,0,0.24)] transition duration-300 ease-out hover:-translate-y-1 hover:border-primary/45 md:min-w-[410px] md:grid md:grid-cols-[112px_1fr_46px] md:gap-3 md:p-3"
              >
                <div className="relative aspect-[2/3] bg-white/10 md:overflow-hidden md:rounded-[16px]">
                  <Image src={item.poster} alt="" fill sizes="220px" className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent md:hidden" />
                  <span className="absolute bottom-3 right-3 text-[44px] font-black leading-none text-primary/90 md:hidden">{index + 1}</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 md:static md:min-w-0 md:p-0 md:py-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-base font-black">{item.title}</h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2 py-1 text-[10px] font-black text-white/86">
                      <Star className="h-3 w-3 fill-[#F5C518] text-[#F5C518]" />
                      {item.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] font-bold text-white/62">
                    {formatMinutes(item.runtime)} &middot; {item.type === "series" ? "Dizi" : "Film"} &middot; {item.genres.slice(0, 2).join(", ")}
                  </p>
                  <p className="mt-3 hidden text-xs leading-5 text-white/62 md:line-clamp-2">{item.summary}</p>
                  <span className="mt-4 hidden h-8 items-center gap-2 rounded-full border border-white/14 px-3 text-[11px] font-black text-white transition group-hover:border-primary group-hover:bg-primary md:inline-flex">
                    <Play className="h-3 w-3 fill-current" />
                    Detay
                  </span>
                </div>
                <span className="hidden self-end text-right text-[38px] font-black leading-none text-primary/80 md:block">{index + 1}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
