import Image from "next/image";
import type { MediaItem } from "@/lib/demo-data";
import { staticProviderInfo, type ProviderInfo } from "@/lib/provider-service";

type ProviderMedia = MediaItem & { providerLogos?: ProviderInfo[] };

const fallbackPlatforms = ["Netflix", "Prime Video", "Disney+", "Max", "Apple TV+", "MUBI", "BluTV", "TOD"];

export function PlatformMarquee({ items }: { items: ProviderMedia[] }) {
  const providers = new Map<string, { name: string; logoUrl?: string | null }>();

  for (const item of items) {
    for (const provider of item.providerLogos ?? []) {
      providers.set(provider.name, { name: provider.name, logoUrl: provider.logoUrl });
    }
    for (const name of item.platforms ?? []) {
      if (!providers.has(name)) {
        const staticProvider = staticProviderInfo(name);
        providers.set(staticProvider?.name ?? name, staticProvider ?? { name });
      }
    }
  }

  const list = [...providers.values()].filter((provider) => provider.name && provider.name !== "Sinema").slice(0, 14);
  const visible: Array<{ name: string; logoUrl?: string | null }> = list.length
    ? list
    : fallbackPlatforms.map((name) => staticProviderInfo(name) ?? { name });
  const doubled = [...visible, ...visible];

  return (
    <section className="bg-[#050508] py-5 text-white">
      <div className="mx-auto w-full max-w-[1680px] px-5 sm:px-8 xl:px-12">
        <div className="overflow-hidden rounded-[26px] bg-black/40 p-3 shadow-[0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur">
          <div className="mb-3 flex items-center justify-between gap-4 px-2">
            <p className="text-[12px] font-black uppercase tracking-wide text-white/58">Nerede izlenir?</p>
            <p className="hidden text-xs font-bold text-white/48 sm:block">Platformlar ve izleme seçenekleri tek yerde.</p>
          </div>
          <div className="platform-marquee flex gap-3">
            {doubled.map((provider, index) => (
              <div
                key={`${provider.name}-${index}`}
                className="flex h-14 min-w-[150px] items-center gap-3 rounded-[18px] bg-white/[0.055] px-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
              >
                {provider.logoUrl ? (
                  <span className="relative h-8 w-8 overflow-hidden rounded-[9px] bg-white">
                    <Image src={provider.logoUrl} alt={provider.name} fill sizes="32px" className="object-cover" />
                  </span>
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-primary text-xs font-black text-white">
                    {provider.name.slice(0, 1)}
                  </span>
                )}
                <span className="truncate text-sm font-black text-white">{provider.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
