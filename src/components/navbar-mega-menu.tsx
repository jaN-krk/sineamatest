"use client";

import { Bookmark, CalendarDays, ChevronDown, Clapperboard, Film, ListOrdered, MapPin, Newspaper, Search, Ticket, Tv } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const groups = [
  {
    title: "Keşfet",
    links: [
      ["Vizyonda", "Sinemadaki filmler, seans ve bilet bağlantıları", "/vizyonda", Ticket],
      ["Popüler", "Bugün en çok aranan film ve diziler", "/populer", ListOrdered],
      ["Akıllı öneri", "Ruh haline göre izlenecek içerik bul", "/#akilli-oneri", Search]
    ]
  },
  {
    title: "Kütüphane",
    links: [
      ["Filmler", "Oyuncu, fragman, platform ve puan", "/filmler", Film],
      ["Diziler", "Sezon, karakter ve benzer dizi önerileri", "/diziler", Tv],
      ["Yakında", "Vizyona girecekler ve yeni sezonlar", "/yakinda", CalendarDays]
    ]
  },
  {
    title: "Blog",
    links: [
      ["Film haberleri", "Vizyon, fragman ve oyuncu gündemi", "/blog", Newspaper],
      ["Çekim yerleri", "Filmler nerede çekildi?", "/blog", MapPin],
      ["Listeler", "İzleme sırası ve özel seçkiler", "/kullanici-listeleri", Bookmark]
    ]
  }
] as const;

export function NavbarMegaMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function show() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  }

  function hideSoon() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 180);
  }

  useEffect(() => {
    function close(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerEnter={show}
      onPointerLeave={hideSoon}
      onFocus={show}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) hideSoon();
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "flex h-10 items-center gap-1 rounded-full px-4 text-sm font-bold text-white/90 transition duration-200 hover:bg-primary/20 hover:text-white focus:outline-none",
          open && "bg-primary/20 text-white"
        )}
      >
        Keşfet
        <ChevronDown className={cn("h-3.5 w-3.5 transition duration-200", open && "rotate-180")} />
      </button>

      <div
        className={cn(
          "mega-menu-surface absolute left-0 top-[calc(100%+14px)] z-[120] w-[min(980px,calc(100vw-32px))] origin-top-left isolate overflow-hidden rounded-[28px] p-3 text-white opacity-0 shadow-[0_34px_110px_rgba(0,0,0,0.58)] transition duration-200",
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2"
        )}
      >
        <span className="mega-menu-caret absolute left-8 top-0 h-3 w-3 -translate-y-1/2 rotate-45" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_18%,rgba(185,28,28,0.18),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]" />
        <div className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr_270px]">
          {groups.map((group) => (
            <div key={group.title} className="rounded-[22px] bg-white/[0.045] p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
              <p className="mb-2 px-1 text-[11px] font-black uppercase tracking-wide text-white/50">{group.title}</p>
              <div className="grid gap-1.5">
                {group.links.map(([label, text, href, Icon]) => (
                  <Link
                    key={`${label}-${href}`}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="group/item grid grid-cols-[38px_1fr] gap-3 rounded-[16px] p-2.5 transition duration-200 hover:bg-white/10"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-[13px] bg-white/8 text-white transition duration-200 group-hover/item:bg-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-black text-white">{label}</span>
                      <span className="mt-1 block text-[11px] leading-4 text-white/62">{text}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <Link href="/vizyonda" onClick={() => setOpen(false)} className="group/card relative min-h-[252px] overflow-hidden rounded-[24px] bg-[#111111] p-5 text-white">
            <Image
              src="https://www.paribucineverse.com/files/movie_posters/HO00008080_639165368145850559_amansiz.png"
              alt=""
              fill
              sizes="300px"
              loading="eager"
              className="object-cover opacity-80 transition duration-700 ease-out group-hover/card:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/64 to-black/10" />
            <div className="relative flex h-full flex-col justify-end">
              <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 text-[11px] font-black uppercase tracking-wide backdrop-blur">
                <Clapperboard className="h-3.5 w-3.5 text-primary" />
                Sinemada şimdi
              </span>
              <span className="text-[21px] font-black leading-tight tracking-[-0.04em]">
                Vizyondaki filmleri salon, format ve biletle birlikte gör.
              </span>
              <span className="mt-3 text-xs font-semibold leading-5 text-white/70">
                Yakın salon, özel format ve bilet bağlantıları tek yerde.
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
