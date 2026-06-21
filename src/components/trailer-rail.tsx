import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { MediaItem } from "@/lib/demo-data";

export function TrailerRail({ items }: { items: MediaItem[] }) {
  const trailers = items.filter((item) => item.trailerUrl).slice(0, 8);
  if (!trailers.length) return null;

  return (
    <section className="premium-shell py-9">
      <div className="overflow-hidden rounded-[30px] bg-[#111111] p-4 text-white shadow-[0_24px_70px_rgba(17,17,17,0.16)] md:p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-black uppercase tracking-wide text-primary">Fragmanlar</p>
            <h2 className="mt-1 text-[25px] font-black tracking-[-0.04em] md:text-[32px]">Vizyona Girecek ve Çok Beklenenler</h2>
          </div>
          <Link href="/yakinda" className="text-xs font-black text-white/64 transition hover:text-white">
            Tümünü gör
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {trailers.map((item, index) => {
            const href = item.type === "series" ? `/dizi/${item.slug}` : `/film/${item.slug}`;
            return (
              <article key={item.slug} className={index === 0 ? "group relative min-h-[330px] overflow-hidden rounded-[26px] bg-black md:col-span-2" : "group relative min-h-[250px] overflow-hidden rounded-[24px] bg-black"}>
                <Image
                  src={item.backdrop || item.poster}
                  alt=""
                  fill
                  sizes={index === 0 ? "(max-width: 1280px) 100vw, 580px" : "320px"}
                  className="object-cover opacity-84 transition duration-700 ease-out group-hover:scale-[1.045]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/58 to-black/10" />
                <a
                  href={item.trailerUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${item.title} fragmanını izle`}
                  className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/16 text-white backdrop-blur transition duration-300 group-hover:bg-primary"
                >
                  <Play className="h-4 w-4 fill-current" />
                </a>
                <Link href={href} className="relative flex h-full min-h-[inherit] flex-col justify-end p-5">
                  <p className="mb-3 inline-flex w-fit rounded-full bg-primary/18 px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-white">
                    {item.type === "series" ? "Dizi" : "Film"}
                  </p>
                  <h3 className={index === 0 ? "line-clamp-2 text-[30px] font-black leading-tight tracking-[-0.045em]" : "line-clamp-2 text-[21px] font-black leading-tight tracking-[-0.035em]"}>
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 max-w-xl text-sm font-semibold leading-6 text-white/70">{item.summary}</p>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
