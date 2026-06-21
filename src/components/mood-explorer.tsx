"use client";

import { Award, Brain, Heart, Laugh, Zap } from "lucide-react";
import { useMemo, useState } from "react";
import { MovieCard } from "@/components/movie-card";
import type { MediaItem } from "@/lib/demo-data";

const moods = [
  { key: "relax", label: "Kafam dağılsın", icon: Laugh, genres: ["Komedi", "Animasyon", "Aile"] },
  { key: "tense", label: "Gerileyim", icon: Zap, genres: ["Gerilim", "Korku", "Gizem"] },
  { key: "think", label: "Düşüneyim", icon: Brain, genres: ["Bilim Kurgu", "Dram", "Gizem"] },
  { key: "family", label: "Ailece izleyeyim", icon: Heart, genres: ["Aile", "Animasyon"] },
  { key: "masterpiece", label: "Başyapıt izleyeyim", icon: Award, genres: ["Dram", "Suç", "Bilim Kurgu"] }
];

export function MoodExplorer({ items }: { items: MediaItem[] }) {
  const [selected, setSelected] = useState<(typeof moods)[number]>(moods[0]);
  const results = useMemo(() => {
    return items
      .filter((item) => item.genres.some((genre) => selected.genres.includes(genre)))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 6);
  }, [items, selected]);

  return (
    <section className="premium-shell py-10">
      <div className="rounded-[24px] border border-black/5 bg-white p-5 shadow-[0_18px_55px_rgba(17,17,17,0.08)] dark:border-white/10 dark:bg-[#0B0B0B] md:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-black uppercase tracking-wide text-primary">Ruh haliyle keşfet</p>
            <h2 className="mt-2 text-[30px] font-black tracking-[-0.04em] text-[#111111] dark:text-white">Bugün nasıl bir şey izlemek istiyorsun?</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {moods.map((mood) => {
              const Icon = mood.icon;
              return (
                <button
                  key={mood.key}
                  type="button"
                  onClick={() => setSelected(mood)}
                  className={mood.key === selected.key ? "inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-black text-white" : "inline-flex items-center gap-2 rounded-full bg-[#F7F7F7] px-4 py-2 text-xs font-black text-[#555555] dark:bg-white/8 dark:text-white/68"}
                >
                  <Icon className="h-4 w-4" />
                  {mood.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
          {results.map((item) => (
            <MovieCard key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
