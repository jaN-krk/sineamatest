import { CalendarDays, Search, SlidersHorizontal, Tags } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CatalogExplorer } from "@/components/catalog-explorer";
import { Badge } from "@/components/ui/badge";
import type { MediaItem } from "@/lib/demo-data";

export function CatalogPage({
  title,
  description,
  items
}: {
  title: string;
  description: string;
  items: MediaItem[];
}) {
  const genres = [...new Set(items.flatMap((item) => item.genres))].slice(0, 6);
  const filters: Array<[string, LucideIcon]> = [
    ["Tür", Tags],
    ["Yıl", CalendarDays],
    ["Platform", Search],
    ["Puan", SlidersHorizontal]
  ];

  return (
    <>
      <section className="premium-shell py-8">
        <div className="overflow-hidden rounded-[28px] border border-black/6 bg-white shadow-[0_24px_70px_rgba(17,17,17,0.08)] dark:border-white/10 dark:bg-[#0B0B0B]">
          <div className="grid gap-6 p-6 md:grid-cols-[1fr_330px] md:p-8">
            <div>
              <Badge className="rounded-full">{items.length} içerik</Badge>
              <h1 className="mt-5 max-w-3xl text-[42px] font-black leading-none tracking-[-0.05em] text-[#111111] md:text-[64px] dark:text-white">
                {title}
              </h1>
              <p className="mt-5 max-w-2xl text-[16px] leading-8 text-[#555555] dark:text-white/62">{description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <span key={genre} className="rounded-full border border-black/8 bg-[#F7F7F7] px-3 py-1.5 text-xs font-black text-[#111111] dark:border-white/10 dark:bg-white/5 dark:text-white">
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid content-end gap-3">
              <div className="rounded-[22px] border border-black/6 bg-[#F7F7F7] p-4 dark:border-white/10 dark:bg-white/5">
                <div className="mb-4 flex items-center gap-2">
                  <SlidersHorizontal className="h-5 w-5 text-primary" />
                  <h2 className="text-sm font-black text-[#111111] dark:text-white">Hızlı filtreler</h2>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {filters.map(([filter, Icon]) => (
                    <span key={filter} className="flex h-10 items-center gap-2 rounded-[13px] bg-white px-3 text-xs font-black text-[#555555] shadow-sm dark:bg-black dark:text-white/62">
                      <Icon className="h-3.5 w-3.5 text-primary" />
                      {filter}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CatalogExplorer items={items} />
    </>
  );
}
