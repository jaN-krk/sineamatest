"use client";

import { BookmarkPlus, CheckCircle2, Heart, Play, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ticketProvidersFor } from "@/lib/cinema-service";
import type { MediaSnapshot } from "@/lib/user-activity";

type ActionState = {
  favorite: boolean;
  watched: boolean;
  watchLater: boolean;
  rating: number | null;
};

const emptyState: ActionState = { favorite: false, watched: false, watchLater: false, rating: null };
const heroOutline = "border-transparent bg-black/40 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)] backdrop-blur hover:bg-primary hover:text-white";

export function RatingButton({ media }: { media: MediaSnapshot }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<ActionState>(emptyState);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    void fetch(`/api/me/actions?slug=${encodeURIComponent(media.slug)}`)
      .then((response) => (response.ok ? response.json() : emptyState))
      .then((data) => {
        if (active) setState(data as ActionState);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [media.slug]);

  async function saveRating(score: number) {
    setMessage("");
    setState((current) => ({ ...current, rating: score }));
    setOpen(false);
    const response = await fetch("/api/me/actions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "rating", score, media })
    });
    if (!response.ok) setMessage("Puan vermek için giriş gerekli.");
  }

  return (
    <div className="relative">
      <Button type="button" variant="outline" onClick={() => setOpen((value) => !value)} className={`h-[58px] rounded-[14px] ${heroOutline}`}>
        <Star className={state.rating ? "h-4 w-4 fill-gold text-gold" : "h-4 w-4"} />
        {state.rating ? `${state.rating}/10` : "Puan Ver"}
      </Button>
      {open ? (
        <div className="absolute right-0 top-[66px] z-20 grid w-[240px] grid-cols-5 gap-2 rounded-[16px] border border-black/10 bg-white p-3 text-[#111111] shadow-[0_18px_40px_rgba(17,17,17,0.18)] dark:border-white/10 dark:bg-[#111111] dark:text-white">
          {Array.from({ length: 10 }).map((_, index) => {
            const value = index + 1;
            return (
              <button
                key={value}
                type="button"
                onClick={() => void saveRating(value)}
                className="h-9 rounded-[10px] border border-black/10 text-sm font-bold transition hover:border-primary hover:bg-primary hover:text-white dark:border-white/10"
              >
                {value}
              </button>
            );
          })}
        </div>
      ) : null}
      {message ? <p className="absolute top-[70px] z-20 w-52 text-xs font-semibold text-primary">{message}</p> : null}
    </div>
  );
}

export function MediaActions({ media, trailerUrl }: { media: MediaSnapshot; trailerUrl: string }) {
  const [state, setState] = useState<ActionState>(emptyState);
  const [message, setMessage] = useState("");
  const ticketProviders = media.type === "movie" ? ticketProvidersFor(media) : [];

  function ticketBadge(name: string) {
    if (name.toLocaleLowerCase("tr").includes("paribu")) return "PC";
    if (name.toLocaleLowerCase("tr").includes("biletinial")) return "B";
    if (name.toLocaleLowerCase("tr").includes("google")) return "G";
    return name.slice(0, 1).toUpperCase();
  }

  useEffect(() => {
    let active = true;
    void fetch(`/api/me/actions?slug=${encodeURIComponent(media.slug)}`)
      .then((response) => (response.ok ? response.json() : emptyState))
      .then((data) => {
        if (active) setState(data as ActionState);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [media.slug]);

  async function toggle(kind: "favorite" | "watched" | "watch_later") {
    setMessage("");
    setState((current) => ({
      ...current,
      favorite: kind === "favorite" ? !current.favorite : current.favorite,
      watched: kind === "watched" ? !current.watched : current.watched,
      watchLater: kind === "watch_later" ? !current.watchLater : current.watchLater
    }));
    const response = await fetch("/api/me/actions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, media })
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      setMessage(data?.error || "Bu işlem için giriş gerekli.");
      return;
    }
    if (data?.state) setState(data.state as ActionState);
  }

  return (
    <div>
      <p className="mb-3 text-xs font-semibold text-white/62">
        Favori, izledim ve liste aksiyonları hesabına kaydedilir. Giriş yapmadıysan{" "}
        <Link href="/giris" className="font-black text-white underline decoration-white/35 underline-offset-4">
          giriş yapman gerekir.
        </Link>
      </p>
      <div className="flex flex-wrap gap-3">
        <Button type="button" variant={state.favorite ? "default" : "outline"} onClick={() => void toggle("favorite")} className={state.favorite ? undefined : heroOutline}>
          <Heart className={state.favorite ? "h-4 w-4 fill-current" : "h-4 w-4"} />
          {state.favorite ? "Favoride" : "Favoriye Ekle"}
        </Button>
        <Button type="button" variant={state.watched ? "default" : "outline"} onClick={() => void toggle("watched")} className={state.watched ? undefined : heroOutline}>
          <CheckCircle2 className={state.watched ? "h-4 w-4 fill-current" : "h-4 w-4"} />
          {state.watched ? "İzlendi" : "İzledim"}
        </Button>
        <Button type="button" variant={state.watchLater ? "default" : "outline"} onClick={() => void toggle("watch_later")} className={state.watchLater ? undefined : heroOutline}>
          <BookmarkPlus className={state.watchLater ? "h-4 w-4 fill-current" : "h-4 w-4"} />
          {state.watchLater ? "Listemde" : "Listeme Ekle"}
        </Button>
        <Button asChild variant="outline" className={heroOutline}>
          <a href={trailerUrl} target="_blank" rel="noopener noreferrer">
            <Play className="h-4 w-4 fill-current" />
            Fragmanı İzle
          </a>
        </Button>
        {ticketProviders.slice(0, 2).map((ticket) => (
          <Button key={`${ticket.name}-${ticket.url}`} asChild variant="outline" className={heroOutline}>
            <a href={ticket.url} target="_blank" rel="noopener noreferrer" title={ticket.note}>
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-[10px] font-black text-[#111111]">
                {ticketBadge(ticket.name)}
              </span>
              {ticket.name}
            </a>
          </Button>
        ))}
      </div>
      {message ? <p className="mt-3 text-sm font-semibold text-primary">{message}</p> : null}
    </div>
  );
}
