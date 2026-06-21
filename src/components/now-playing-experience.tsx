import { CalendarDays, Clapperboard, ExternalLink, Film, MapPin, Search, Star, Ticket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CinemaShowtimePanel } from "@/components/cinema-showtime-panel";
import type { MediaItem } from "@/lib/demo-data";
import { formatMinutes } from "@/lib/utils";

const formatLogos = [
  { label: "IMAX", text: "Dev perde ve güçlü ses" },
  { label: "4DX", text: "Hareketli koltuk ve efekt" },
  { label: "ScreenX", text: "270 derece görüntü" },
  { label: "VIP", text: "Premium salon" }
];

export function NowPlayingExperience({ items }: { items: MediaItem[] }) {
  const featured = items[0];
  const wall = items.slice(1, 6);
  const rest = items.slice(6, 16);

  if (!featured) return null;

  return (
    <main className="bg-white pb-16 text-[#111111] dark:bg-black dark:text-white">
      <section className="relative -mt-[72px] overflow-hidden bg-[#070707] pt-[calc(5rem+72px)] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_20%,rgba(185,28,28,.22),transparent_34%),linear-gradient(180deg,#070707,#111111)]" />
        <Image src={featured.backdrop || featured.poster} alt="" fill sizes="100vw" priority className="object-cover opacity-34" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,7,7,.96),rgba(7,7,7,.76),rgba(7,7,7,.38)),linear-gradient(0deg,#070707,transparent_48%)]" />

        <div className="premium-shell relative grid min-h-[620px] items-center gap-10 py-10 lg:grid-cols-[1fr_340px]">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-white/14 bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-wide backdrop-blur">
              Sinemada bu hafta
            </span>
            <h1 className="mt-5 line-clamp-3 text-[44px] font-black leading-[1] tracking-[-0.045em] md:text-[68px]">{featured.title}</h1>
            <p className="mt-5 line-clamp-3 max-w-xl text-base leading-7 text-white/76 md:text-lg md:leading-8">{featured.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={featured.ticketUrl || "https://www.paribucineverse.com/vizyondakiler"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-black text-white shadow-[0_18px_42px_rgba(185,28,28,.34)] transition hover:-translate-y-0.5 hover:bg-[#991B1B]"
              >
                <Ticket className="h-4 w-4" />
                Seans ve bilet bak
              </a>
              <Link
                href={`/film/${featured.slug}`}
                className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-white/18 bg-white/10 px-6 text-sm font-black text-white backdrop-blur transition hover:bg-white hover:text-black"
              >
                Detay sayfası
                <ExternalLink className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <Link href={`/film/${featured.slug}`} className="group block">
              <div className="relative aspect-[2/3] overflow-hidden rounded-[30px] border border-white/14 bg-white/10 p-2 shadow-[0_34px_90px_rgba(0,0,0,.44)]">
                <div className="relative h-full overflow-hidden rounded-[22px]">
                  <Image src={featured.poster} alt={`${featured.title} afişi`} fill sizes="340px" className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]" />
                </div>
              </div>
            </Link>
          </div>
        </div>

        {wall.length ? (
          <div className="premium-shell relative -mt-12 pb-10 lg:-mt-24">
            <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] lg:grid lg:max-w-[760px] lg:grid-cols-5 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
              {wall.map((movie) => (
                <Link
                  key={movie.slug}
                  href={`/film/${movie.slug}`}
                  className="group min-w-[132px] rounded-[18px] border border-white/16 bg-black/50 p-2 text-white shadow-[0_18px_45px_rgba(0,0,0,.32)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/12 lg:min-w-0"
                >
                  <div className="relative aspect-[2/3] overflow-hidden rounded-[13px] bg-white/8">
                    <Image src={movie.poster} alt="" fill sizes="140px" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
                  </div>
                  <p className="mt-2 line-clamp-1 text-[11px] font-black">{movie.title}</p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <section className="premium-shell relative z-10 py-8">
        <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-[1fr_1fr_1fr_0.92fr]">
          <MiniInfo icon={<Ticket className="h-4 w-4" />} title="Fiyat kontrolü" text="Paribu ve Biletinial bilet sayfalarından seans ve fiyat kontrolü." />
          <MiniInfo icon={<MapPin className="h-4 w-4" />} title="Yakın salon" text="Konum izniyle salonlar mesafeye göre sıralanır; seans ve harita aynı kartta." />
          <MiniInfo icon={<Search className="h-4 w-4" />} title="Hızlı filtre" text="Çocukla gidilir mi, IMAX değer mi, uygun seans var mı gibi karar soruları." />
          <div className="rounded-[20px] border border-black/8 bg-[#111111] p-3 text-white shadow-[0_14px_34px_rgba(17,17,17,.12)] md:col-span-3 xl:col-span-1">
            <p className="flex items-center gap-2 text-sm font-black">
              <Clapperboard className="h-4 w-4 text-primary" />
              Formatlar
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {formatLogos.map((format) => (
                <span key={format.label} title={format.text} className="rounded-full bg-white px-3 py-1.5 text-center text-[11px] font-black text-black">
                  {format.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="premium-shell pb-12">
        <div className="rounded-[28px] border border-black/8 bg-white p-5 shadow-[0_24px_70px_rgba(17,17,17,.08)] dark:border-white/10 dark:bg-[#0B0B0B]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-black uppercase tracking-wide text-primary">Vizyon listesi</p>
              <h2 className="mt-2 text-[34px] font-black tracking-[-0.05em]">Sinemada bu hafta</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#555555] dark:text-white/60">
                Güncel vizyon filmleri; afiş, tür, süre ve bilet bağlantısıyla listelenir.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Aile", "Animasyon", "Aksiyon", "Dram"].map((tag) => (
                <span key={tag} className="rounded-full border border-black/8 px-3 py-2 text-xs font-black dark:border-white/12">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.slice(0, 12).map((movie) => (
              <NowPlayingCard key={movie.slug} item={movie} />
            ))}
          </div>
        </div>
      </section>

      <section className="premium-shell pb-12">
        <CinemaShowtimePanel media={featured} compact />
      </section>

      {rest.length ? (
        <section className="premium-shell pb-20">
          <div className="rounded-[28px] border border-black/8 bg-[#F6F6F6] p-5 dark:border-white/10 dark:bg-white/5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-[24px] font-black tracking-[-0.04em]">Diğer vizyon seçenekleri</h2>
              <CalendarDays className="h-5 w-5 text-primary" />
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {rest.slice(0, 6).map((movie) => (
                <Link
                  key={movie.slug}
                  href={`/film/${movie.slug}`}
                  className="group grid grid-cols-[82px_1fr] gap-4 rounded-[20px] bg-white p-3 transition hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(17,17,17,.1)] dark:bg-black"
                >
                  <div className="relative aspect-[2/3] overflow-hidden rounded-[15px]">
                    <Image src={movie.poster} alt="" fill sizes="82px" className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="min-w-0 py-1">
                    <p className="truncate text-base font-black">{movie.title}</p>
                    <p className="mt-1 text-xs font-bold text-[#666666] dark:text-white/55">{movie.genres.slice(0, 2).join(", ")}</p>
                    <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#555555] dark:text-white/58">{movie.summary}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-black text-primary">
                      <Clapperboard className="h-3.5 w-3.5" />
                      Seanslara git
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}

function NowPlayingCard({ item }: { item: MediaItem }) {
  return (
    <Link
      href={`/film/${item.slug}`}
      className="group overflow-hidden rounded-[22px] border border-black/8 bg-white shadow-[0_10px_30px_rgba(17,17,17,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_54px_rgba(17,17,17,.13)] dark:border-white/10 dark:bg-black"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-[#111111]">
        <Image src={item.poster} alt={`${item.title} afişi`} fill sizes="(max-width:768px) 50vw, 230px" className="object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-black text-black backdrop-blur">{item.year}</span>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-black text-white backdrop-blur">
          <Star className="h-3 w-3 fill-[#F5C518] text-[#F5C518]" />
          {item.rating.toFixed(1)}
        </span>
      </div>
      <div className="p-3">
        <h3 className="line-clamp-1 text-[15px] font-black tracking-[-0.02em]">{item.title}</h3>
        <p className="mt-1 text-[11px] font-bold text-[#666666] dark:text-white/55">
          {formatMinutes(item.runtime)} - {item.genres.slice(0, 2).join(", ")}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-primary/10 px-2.5 py-1.5 text-[10px] font-black text-primary">Bilet bak</span>
          <Film className="h-3.5 w-3.5 text-[#777777] transition group-hover:text-primary" />
        </div>
      </div>
    </Link>
  );
}

function MiniInfo({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-[20px] border border-black/8 bg-white p-3 shadow-[0_14px_34px_rgba(17,17,17,.07)] dark:border-white/10 dark:bg-[#0B0B0B]">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[12px] bg-primary/10 text-primary">{icon}</span>
        <h3 className="text-sm font-black tracking-[-0.025em]">{title}</h3>
      </div>
      <p className="mt-2 line-clamp-2 text-[12px] leading-5 text-[#555555] dark:text-white/58">{text}</p>
    </div>
  );
}
