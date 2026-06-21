import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MovieCard } from "@/components/movie-card";
import type { MediaItem } from "@/lib/demo-data";

export function ContentSection({
  title,
  eyebrow,
  href,
  items
}: {
  title: string;
  eyebrow?: string;
  href?: string;
  items: MediaItem[];
}) {
  if (!items.length) return null;

  return (
    <section className="premium-shell py-9">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          {eyebrow ? <p className="mb-1 text-[12px] font-black uppercase tracking-wide text-primary">{eyebrow}</p> : null}
          <h2 className="text-[26px] font-black tracking-[-0.03em] text-[#111111] dark:text-white">{title}</h2>
        </div>
        {href ? (
          <Link href={href} className="inline-flex items-center gap-1 text-[13px] font-bold text-primary transition hover:gap-2">
            Tümünü Gör
            <ChevronRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
        {items.map((item) => (
          <MovieCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}
