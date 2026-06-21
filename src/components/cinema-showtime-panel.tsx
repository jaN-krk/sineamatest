"use client";

import { AlertCircle, ExternalLink, LocateFixed, MapPin, MessageSquareWarning, Ticket } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { cinemaChains, cinemaFormatHighlights, cinemaPriceInsights, haversineKm, ticketProvidersFor } from "@/lib/cinema-service";
import type { MediaItem } from "@/lib/demo-data";
import { cn, formatMinutes } from "@/lib/utils";

type LocationState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; lat: number; lng: number }
  | { status: "error"; message: string };

export function CinemaShowtimePanel({ media, compact = false }: { media: MediaItem; compact?: boolean }) {
  const [location, setLocation] = useState<LocationState>({ status: "idle" });
  const [complaint, setComplaint] = useState("");
  const [sent, setSent] = useState(false);
  const ticketProviders = ticketProvidersFor(media);

  const nearby = useMemo(() => {
    if (location.status !== "ready") return cinemaChains;
    return [...cinemaChains]
      .map((cinema) => ({ ...cinema, distance: haversineKm(location, cinema) }))
      .sort((a, b) => a.distance - b.distance);
  }, [location]);

  function ticketBadge(name: string) {
    if (name.toLocaleLowerCase("tr").includes("paribu")) return "PC";
    if (name.toLocaleLowerCase("tr").includes("biletinial")) return "B";
    if (name.toLocaleLowerCase("tr").includes("google")) return "G";
    return name.slice(0, 1).toUpperCase();
  }

  function requestLocation() {
    if (!navigator.geolocation) {
      setLocation({ status: "error", message: "Tarayıcı konum desteği vermiyor." });
      return;
    }
    setLocation({ status: "loading" });
    navigator.geolocation.getCurrentPosition(
      (position) => setLocation({ status: "ready", lat: position.coords.latitude, lng: position.coords.longitude }),
      () => setLocation({ status: "error", message: "Konum izni verilmedi. Popüler salonlar listeleniyor." }),
      { enableHighAccuracy: true, timeout: 9000 }
    );
  }

  async function sendComplaint() {
    if (!complaint.trim()) return;
    setSent(false);
    await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "cinema_complaint",
        page: window.location.href,
        title: `${media.title} sinema deneyimi`,
        message: complaint
      })
    }).catch(() => undefined);
    window.location.href = `mailto:can900123r@gmail.com?subject=${encodeURIComponent(`${media.title} sinema şikayeti`)}&body=${encodeURIComponent(complaint)}`;
    setSent(true);
    setComplaint("");
  }

  if (compact) {
    return (
      <section className="rounded-[32px] border border-black/8 bg-white p-5 shadow-[0_24px_70px_rgba(17,17,17,0.09)] dark:border-white/10 dark:bg-[#0B0B0B] md:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-black uppercase tracking-wide text-primary">Bilet ve salon</p>
            <h2 className="mt-1 text-[30px] font-black tracking-[-0.045em] md:text-[38px]">Seans, format ve yakın salon</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#555555] dark:text-white/58 md:text-base md:leading-7">
              Bilet sayfasına geç, özel formatları kontrol et ve konumuna göre yakın salonları karşılaştır.
            </p>
          </div>
          <Button type="button" onClick={requestLocation} className="h-12 rounded-full px-5">
            <LocateFixed className="h-4 w-4" />
            {location.status === "loading" ? "Konum alınıyor" : "Yakınımdaki salonlar"}
          </Button>
        </div>

        {location.status === "error" ? (
          <div className="mt-4 flex items-center gap-2 rounded-[16px] bg-primary/8 p-3 text-sm font-semibold text-primary">
            <AlertCircle className="h-4 w-4" />
            {location.message}
          </div>
        ) : null}

        <div className="mt-6 grid items-start gap-5 xl:grid-cols-[1fr_1.15fr]">
          <div className="grid content-start gap-3">
            {ticketProviders.map((provider, index) => (
              <a
                key={`${provider.name}-${provider.url}-${index}`}
                href={provider.url}
                target="_blank"
                rel="noopener noreferrer"
                className="grid min-h-[84px] grid-cols-[48px_1fr_auto] items-center gap-4 rounded-[22px] border border-black/8 bg-[#F7F7F7] p-4 transition duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/26 hover:bg-white hover:shadow-[0_16px_38px_rgba(17,17,17,0.1)] dark:border-white/10 dark:bg-white/5"
              >
                <span className="flex h-12 min-w-12 items-center justify-center rounded-[16px] bg-primary text-[13px] font-black text-white">
                  {ticketBadge(provider.name)}
                </span>
                <span className="min-w-0">
                  <p className="truncate text-base font-black">{provider.label}</p>
                  <p className="mt-1 line-clamp-2 text-xs font-semibold leading-5 text-[#666666] dark:text-white/55">{provider.note}</p>
                </span>
                <ExternalLink className="h-4 w-4 text-[#999999]" />
              </a>
            ))}
          </div>

          <div className="rounded-[24px] border border-black/8 bg-[#FAFAFA] p-4 dark:border-white/10 dark:bg-white/[0.035] md:p-5">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-black">
              <Ticket className="h-4 w-4 text-primary" />
              Format ve fiyat
            </h3>
            <div className="flex flex-wrap gap-2">
              {cinemaFormatHighlights.map((format) => (
                <span key={format.name} title={format.text} className="inline-flex h-9 items-center rounded-full border border-black/8 bg-white px-4 text-xs font-black shadow-sm dark:border-white/10 dark:bg-black">
                  {format.name}
                </span>
              ))}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {cinemaPriceInsights.map((price) => (
                <div key={price.label} className="min-h-[104px] rounded-[18px] bg-white p-4 shadow-sm dark:bg-black/40">
                  <p className="line-clamp-2 text-xs font-black leading-4">{price.label}</p>
                  <p className="mt-2 text-sm font-black text-primary">{price.value}</p>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-[#666666] dark:text-white/52">{price.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {nearby.slice(0, 6).map((cinema) => {
            const distance = "distance" in cinema && typeof cinema.distance === "number" ? cinema.distance : null;
            return (
              <div key={cinema.name} className="rounded-[20px] border border-black/5 bg-[#F7F7F7] p-4 transition duration-300 hover:border-primary/20 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/8">
                <p className="truncate text-sm font-black">{cinema.name}</p>
                <p className="mt-1 text-xs text-[#666666] dark:text-white/55">
                  {cinema.district}, {cinema.city}
                  {distance !== null ? ` · ${distance.toFixed(1)} km` : ""}
                </p>
                <p className="mt-2 line-clamp-1 text-[11px] font-semibold text-[#777777] dark:text-white/48">{cinema.formats.join(", ")}</p>
                <div className="mt-4 flex gap-2">
                  <a href={cinema.ticketUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-3 py-1.5 text-[11px] font-black text-white">
                    Seans
                  </a>
                  <a href={cinema.mapsUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-3 py-1.5 text-[11px] font-black text-[#111111] dark:bg-black dark:text-white">
                    Harita
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section className={cn("overflow-hidden rounded-[30px] border border-black/8 bg-white p-5 shadow-[0_24px_74px_rgba(17,17,17,0.08)] dark:border-white/10 dark:bg-[#0B0B0B]")}>
      <div className="grid gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">
        <div className="relative min-h-[440px] overflow-hidden rounded-[26px] bg-[#111111] p-5 text-white">
          <Image src={media.poster} alt="" fill sizes="380px" className="object-cover opacity-72" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/62 to-black/15" />
          <div className="relative flex h-full min-h-[400px] flex-col justify-end">
            <span className="mb-3 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-[11px] font-black uppercase tracking-wide">Sinemada izle</span>
            <h2 className="text-[34px] font-black leading-tight tracking-[-0.04em]">{media.title}</h2>
            <p className="mt-3 text-sm font-semibold text-white/70">{formatMinutes(media.runtime)} · {media.genres.slice(0, 2).join(", ")}</p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <Button type="button" onClick={requestLocation} className="h-11 rounded-full bg-white text-black hover:bg-primary hover:text-white">
                <LocateFixed className="h-4 w-4" />
                {location.status === "loading" ? "Konum alınıyor" : "Yakındaki salonlar"}
              </Button>
              <a href={media.ticketUrl || "https://www.paribucineverse.com/vizyondakiler"} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-transparent bg-black/40 text-sm font-black text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)] backdrop-blur transition hover:bg-primary">
                <Ticket className="h-4 w-4" />
                Bilet
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="grid gap-3 md:grid-cols-3">
            {ticketProviders.map((provider, index) => (
              <a key={`${provider.name}-${provider.url}-${index}`} href={provider.url} target="_blank" rel="noopener noreferrer" className="group rounded-[22px] border border-black/8 bg-[#F7F7F7] p-4 transition hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_40px_rgba(17,17,17,0.1)] dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/8">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 min-w-11 items-center justify-center rounded-[15px] bg-primary text-[12px] font-black text-white">{ticketBadge(provider.name)}</span>
                  <ExternalLink className="h-4 w-4 text-[#888888] transition group-hover:text-primary" />
                </div>
                <h3 className="mt-4 text-sm font-black">{provider.label}</h3>
                <p className="mt-2 text-xs leading-5 text-[#555555] dark:text-white/58">{provider.note}</p>
              </a>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_330px]">
            <div className="rounded-[22px] border border-black/8 p-4 dark:border-white/10">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 text-sm font-black">
                  <MapPin className="h-4 w-4 text-primary" />
                  Yakındaki salonlar
                </h3>
                <span className="text-[11px] font-bold text-[#777777] dark:text-white/50">{location.status === "ready" ? "Konuma göre" : "Popüler salonlar"}</span>
              </div>
              <div className="grid gap-2">
                {nearby.slice(0, 5).map((cinema) => {
                  const distance = "distance" in cinema && typeof cinema.distance === "number" ? cinema.distance : null;
                  return (
                    <div key={cinema.name} className="grid gap-3 rounded-[16px] bg-[#F7F7F7] p-3 dark:bg-white/5 md:grid-cols-[1fr_auto]">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-black">{cinema.name}</p>
                        <p className="mt-1 text-xs text-[#555555] dark:text-white/58">
                          {cinema.district}, {cinema.city}
                          {distance !== null ? ` · ${distance.toFixed(1)} km` : ""}
                        </p>
                        <p className="mt-1 text-[11px] text-[#777777] dark:text-white/48">{cinema.priceNote}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 md:justify-end">
                        <a href={cinema.ticketUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-primary px-3 py-1.5 text-xs font-black text-white">Seans</a>
                        <a href={cinema.mapsUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-3 py-1.5 text-xs font-black text-[#111111] dark:bg-black dark:text-white">Harita</a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3">
              <div className="rounded-[22px] border border-black/8 p-4 dark:border-white/10">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-black">
                  <Ticket className="h-4 w-4 text-primary" />
                  Format ve fiyat
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cinemaFormatHighlights.map((format) => (
                    <span key={format.name} title={format.text} className="rounded-full border border-black/8 bg-[#F7F7F7] px-3 py-1.5 text-xs font-black dark:border-white/10 dark:bg-white/5">{format.name}</span>
                  ))}
                </div>
                <div className="mt-3 grid gap-2">
                  {cinemaPriceInsights.map((price) => (
                    <div key={price.label} className="rounded-[14px] bg-[#F7F7F7] p-3 dark:bg-white/5">
                      <p className="text-xs font-black">{price.label}</p>
                      <p className="mt-1 text-sm font-black text-primary">{price.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[22px] border border-black/8 p-4 dark:border-white/10">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-black">
                  <MessageSquareWarning className="h-4 w-4 text-primary" />
                  Sinema deneyimi
                </h3>
                <textarea value={complaint} onChange={(event) => setComplaint(event.target.value)} placeholder="Salon, fiyat, ses, görüntü veya temizlikle ilgili notunu yaz." className="min-h-[82px] w-full resize-none rounded-[14px] border border-black/8 bg-[#F7F7F7] p-3 text-sm outline-none focus:border-primary dark:border-white/10 dark:bg-white/5" />
                <button type="button" onClick={sendComplaint} className="mt-3 w-full rounded-[14px] bg-[#111111] px-4 py-3 text-sm font-black text-white transition hover:bg-primary">Şikayeti gönder</button>
                {sent ? <p className="mt-2 text-xs font-semibold text-primary">E-posta taslağı açıldı ve kayıt alındı.</p> : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
