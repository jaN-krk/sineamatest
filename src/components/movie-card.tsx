import Image from "next/image";
import Link from "next/link";
import { Play, Star } from "lucide-react";
import type { MediaItem } from "@/lib/demo-data";

export function MovieCard({ item, compact = false }: { item: MediaItem; compact?: boolean }) {
  const href = item.type === "series" ? `/dizi/${item.slug}` : `/film/${item.slug}`;

  return (
    <Link href={href} className="group block h-full">
      <article className="group/card h-full overflow-hidden rounded-[22px] border border-black/5 bg-white p-2 shadow-[0_12px_34px_rgba(17,17,17,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_52px_rgba(17,17,17,0.16)] dark:border-white/10 dark:bg-[#101010]">
        <div className="relative aspect-[2/3] overflow-hidden rounded-[18px] bg-muted">
          <Image
            src={item.poster}
            alt={`${item.title} afişi`}
            fill
            sizes="(max-width: 768px) 52vw, 220px"
            className="object-cover transition duration-500 group-hover/card:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/86 via-black/38 to-transparent p-3 text-white">
            <div className="flex min-h-8 items-center justify-between">
              <span className="flex items-center gap-1 rounded-full bg-black/30 px-2 py-1 text-sm font-bold backdrop-blur">
                <Star className="h-4 w-4 fill-gold text-gold" />
                {item.rating.toFixed(1)}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/22 backdrop-blur transition group-hover/card:bg-primary">
                <Play className="h-3.5 w-3.5 fill-white text-white" />
              </span>
            </div>
          </div>
        </div>
        <div className={compact ? "min-h-[58px] space-y-1 px-1.5 pb-1 pt-3" : "min-h-[78px] space-y-2 px-2 pb-2 pt-3"}>
          <h3 className={compact ? "line-clamp-2 text-[13px] font-bold leading-snug text-[#111111] dark:text-white" : "line-clamp-2 text-[15px] font-bold leading-snug text-[#111111] dark:text-white"}>
            {item.title}
          </h3>
          {!compact ? (
            <div className="flex items-center gap-2 overflow-hidden text-xs font-medium text-[#555555] dark:text-white/62">
              <span>{item.year}</span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-[#B91C1C]" />
              <span className="truncate">{item.platforms[0] ?? item.genres[0] ?? "CineScope"}</span>
            </div>
          ) : null}
        </div>
      </article>
    </Link>
  );
}
