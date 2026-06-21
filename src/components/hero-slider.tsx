"use client";

import { BookmarkPlus, ChevronLeft, ChevronRight, Play, Star, Ticket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import type { MediaItem } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const storageEvent = "cinescope-storage";

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener(storageEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(storageEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

function readWatchlistRaw() {
  if (typeof window === "undefined") return "[]";
  return localStorage.getItem("cinescope:watchlist") ?? "[]";
}

function parseList(value: string) {
  try {
    return JSON.parse(value) as string[];
  } catch {
    return [];
  }
}

const outlineButton = "border-transparent bg-black/40 px-5 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)] backdrop-blur hover:bg-primary hover:text-white";

export function HeroSlider({ slides }: { slides: MediaItem[] }) {
  const safeSlides = useMemo(() => slides.filter((slide) => slide.backdrop && slide.poster), [slides]);
  const [index, setIndex] = useState(0);
  const watchlistRaw = useSyncExternalStore(subscribe, readWatchlistRaw, () => "[]");
  const savedSlugs = parseList(watchlistRaw);
  const active = safeSlides[index] ?? safeSlides[0];

  if (!active) return null;

  const href = active.type === "series" ? `/dizi/${active.slug}` : `/film/${active.slug}`;
  const saved = savedSlugs.includes(active.slug);

  function previous() {
    setIndex((current) => (current - 1 + safeSlides.length) % safeSlides.length);
  }

  function next() {
    setIndex((current) => (current + 1) % safeSlides.length);
  }

  function toggleWatchlist() {
    const current = JSON.parse(localStorage.getItem("cinescope:watchlist") || "[]") as string[];
    const nextList = current.includes(active.slug) ? current.filter((slug) => slug !== active.slug) : [...current, active.slug];
    localStorage.setItem("cinescope:watchlist", JSON.stringify(nextList));
    window.dispatchEvent(new Event(storageEvent));
    void fetch("/api/me/actions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "watch_later", media: active })
    }).catch(() => undefined);
  }

  return (
    <section className="relative -mt-[72px] bg-[#050508]" data-hero-slider>
      <div
        className="relative min-h-[760px] overflow-hidden bg-[#070707] md:min-h-[calc(100svh-72px)]"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") previous();
          if (event.key === "ArrowRight") next();
        }}
      >
        <Image
          key={active.slug}
          src={active.backdrop}
          alt={`${active.title} kapak görseli`}
          fill
          priority
          sizes="100vw"
          className="hero-kenburns object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.88)_0%,rgba(0,0,0,.66)_34%,rgba(0,0,0,.28)_62%,rgba(0,0,0,.78)_100%),linear-gradient(0deg,rgba(0,0,0,.95)_0%,rgba(0,0,0,.08)_58%)]" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#050508] via-[#050508]/72 to-transparent" />

        <div className="mx-auto grid min-h-[760px] w-full max-w-[1580px] items-center gap-8 px-5 pb-28 pt-[112px] text-white sm:px-8 md:min-h-screen md:grid-cols-[minmax(0,1fr)_360px] md:pb-28 md:pt-[118px] lg:grid-cols-[minmax(0,1fr)_430px] xl:px-12">
          <div key={`copy-${active.slug}`} className="hero-copy-in max-w-[760px] pt-8 md:pt-0">
            <Link href={href} className="mb-5 block w-[150px] md:hidden">
              <span className="relative block aspect-[2/3] overflow-hidden rounded-[22px] bg-black/30 shadow-[0_22px_55px_rgba(0,0,0,0.46)]">
                <Image src={active.poster} alt={`${active.title} afişi`} fill sizes="150px" className="object-cover" />
              </span>
            </Link>

            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-[8px] bg-primary px-3 py-1 text-[11px] font-black uppercase tracking-wide">
                {active.type === "series" ? "Dizi" : "Film"}
              </span>
              <span className="flex items-center gap-1 rounded-full bg-black/40 px-3 py-1 text-sm font-semibold backdrop-blur">
                <Star className="h-4 w-4 fill-gold text-gold" />
                {active.rating.toFixed(1)}
              </span>
              <span className="text-sm font-bold text-white/82">{active.year}</span>
              <span className="text-sm font-bold text-white/82">{active.genres.slice(0, 3).join(", ")}</span>
            </div>

            <h1 className="line-clamp-3 max-w-4xl text-balance pb-1 text-[42px] font-black leading-[1.08] tracking-[-0.035em] text-white drop-shadow-[0_16px_34px_rgba(0,0,0,0.42)] md:text-[68px] lg:text-[82px]">
              {active.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[16px] font-bold leading-7 text-white/86 md:mt-7 md:text-[20px] md:leading-8">
              {active.type === "series"
                ? "Popüler dizileri, yeni sezonları, oyuncuları, fragmanları ve nerede izleneceğini tek yerde gör."
                : "Gündemdeki filmi keşfet; bilet, yakın salon, özel format ve fragman tek yerde."}
            </p>
            <p className="mt-4 line-clamp-3 max-w-2xl text-[14px] font-semibold leading-6 text-white/70 md:mt-5 md:text-[16px] md:leading-7">
              {active.summary}
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5 md:mt-9 md:gap-3">
              <Button asChild className="h-11 rounded-full px-5 md:h-[52px] md:px-7">
                <Link href={href}>Detayları Gör</Link>
              </Button>
              <Button asChild variant="outline" className={`h-11 rounded-full md:h-[52px] md:px-7 ${outlineButton}`}>
                <a href={active.trailerUrl} target="_blank" rel="noreferrer">
                  <Play className="h-4 w-4 fill-current" />
                  Fragmanı İzle
                </a>
              </Button>
              {active.type === "movie" ? (
                <Button asChild variant="outline" className={`hidden h-11 rounded-full sm:inline-flex md:h-[52px] md:px-7 ${outlineButton}`}>
                  <Link href={`${href}#sinemalar`}>
                    <Ticket className="h-4 w-4" />
                    Bilet ve Salon
                  </Link>
                </Button>
              ) : null}
              <Button type="button" variant="outline" onClick={toggleWatchlist} className={`h-11 rounded-full md:h-[52px] md:px-7 ${outlineButton}`}>
                <BookmarkPlus className={cn("h-4 w-4", saved && "fill-current")} />
                {saved ? "Listemde" : "Listeme Ekle"}
              </Button>
            </div>
          </div>

          <Link href={href} className="hero-copy-in group hidden justify-self-end md:block">
            <div className="relative aspect-[2/3] w-[330px] overflow-hidden rounded-[34px] bg-black/30 p-2 shadow-[0_34px_90px_rgba(0,0,0,0.5)] backdrop-blur lg:w-[390px]">
              <div className="relative h-full overflow-hidden rounded-[26px]">
                <Image src={active.poster} alt={`${active.title} afişi`} fill sizes="420px" className="object-cover transition duration-700 ease-out group-hover:scale-[1.045]" />
              </div>
            </div>
          </Link>
        </div>

        {safeSlides.length > 1 ? (
          <>
            <button
              type="button"
              onClick={previous}
              aria-label="Önceki içerik"
              className="absolute bottom-11 left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-transparent bg-black/60 text-white shadow-[0_12px_32px_rgba(0,0,0,0.32)] backdrop-blur transition hover:bg-primary md:left-auto md:right-[92px] md:bottom-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Sonraki içerik"
              className="absolute bottom-11 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-transparent bg-black/60 text-white shadow-[0_12px_32px_rgba(0,0,0,0.32)] backdrop-blur transition hover:bg-primary md:right-10 md:bottom-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="absolute bottom-5 left-1/2 z-20 flex max-w-[calc(100vw-8rem)] -translate-x-1/2 gap-2 overflow-hidden md:bottom-7 lg:hidden">
              {safeSlides.slice(0, 8).map((slide, slideIndex) => (
                <button
                  type="button"
                  key={slide.slug}
                  aria-label={`${slide.title} göster`}
                  onClick={() => setIndex(slideIndex)}
                  className={cn("h-2 rounded-full transition-all duration-300", slideIndex === index ? "w-10 bg-white" : "w-2 bg-white/45 hover:bg-white/75")}
                />
              ))}
            </div>
            <div className="absolute bottom-7 left-1/2 z-20 hidden w-[min(980px,calc(100vw-48px))] -translate-x-1/2 overflow-hidden rounded-[24px] bg-black/50 p-2 shadow-[0_20px_70px_rgba(0,0,0,0.46)] backdrop-blur-xl lg:block">
              <div className="flex gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {safeSlides.map((slide, slideIndex) => (
                  <button
                    type="button"
                    key={`thumb-${slide.slug}`}
                    aria-label={`${slide.title} seç`}
                    onClick={() => setIndex(slideIndex)}
                    className={cn(
                      "grid min-w-[190px] grid-cols-[48px_1fr] items-center gap-3 overflow-hidden rounded-[17px] p-2 text-left transition duration-200",
                      slideIndex === index ? "bg-primary/20 shadow-[0_10px_24px_rgba(0,0,0,0.35)]" : "bg-white/[0.035] opacity-80 hover:bg-white/10 hover:opacity-100"
                    )}
                  >
                    <span className="relative block h-[62px] w-12 overflow-hidden rounded-[11px] bg-black/30">
                      <Image src={slide.poster} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[12px] font-black text-white">{slide.title}</span>
                      <span className="mt-1 block truncate text-[10px] font-semibold text-white/70">{slide.year} - {slide.genres[0]}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
