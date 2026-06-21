import { tmdbFetch } from "@/lib/tmdb";

export type ProviderInfo = {
  id: number;
  name: string;
  logoUrl: string | null;
};

export interface ProviderService {
  getMovieProviders(movieId: number, country?: string): Promise<ProviderInfo[]>;
  getTvProviders(tvId: number, country?: string): Promise<ProviderInfo[]>;
}

type WatchProviderResponse = {
  results?: Record<
    string,
    {
      flatrate?: Array<{ provider_id: number; provider_name: string; logo_path?: string }>;
      rent?: Array<{ provider_id: number; provider_name: string; logo_path?: string }>;
      buy?: Array<{ provider_id: number; provider_name: string; logo_path?: string }>;
    }
  >;
};

const logo = (path?: string) => (path ? `https://image.tmdb.org/t/p/w92${path}` : null);

const staticProviderLogos: Array<ProviderInfo & { aliases: string[] }> = [
  { id: 8, name: "Netflix", logoUrl: logo("/pbpMk2JmcoNnQwx5JGpXngfoWtp.jpg"), aliases: ["Netflix"] },
  { id: 119, name: "Amazon Prime Video", logoUrl: logo("/pvske1MyAoymrs5bguRfVqYiM9a.jpg"), aliases: ["Prime Video", "Amazon Prime Video"] },
  { id: 337, name: "Disney Plus", logoUrl: logo("/97yvRBw1GzX7fXprcF80er19ot.jpg"), aliases: ["Disney+", "Disney Plus"] },
  { id: 1899, name: "HBO Max", logoUrl: logo("/jbe4gVSfRlbPTdESXhEKpornsfu.jpg"), aliases: ["Max", "HBO Max"] },
  { id: 2, name: "Apple TV Store", logoUrl: logo("/SPnB1qiCkYfirS2it3hZORwGVn.jpg"), aliases: ["Apple TV+", "Apple TV", "Apple TV Store"] },
  { id: 11, name: "MUBI", logoUrl: logo("/x570VpH2C9EKDf1riP83rYc5dnL.jpg"), aliases: ["MUBI"] },
  { id: 1826, name: "TOD TV", logoUrl: logo("/gaDNJ1xISHBBq9LQXwwe8PPSRHD.jpg"), aliases: ["TOD", "TOD TV"] },
  { id: 283, name: "Crunchyroll", logoUrl: logo("/fzN5Jok5Ig1eJ7gyNGoMhnLSCfh.jpg"), aliases: ["Crunchyroll"] },
  { id: 3, name: "Google Play Movies", logoUrl: logo("/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg"), aliases: ["Google Play", "Google Play Movies"] },
  { id: 1904, name: "TV+", logoUrl: logo("/c8ryDZroFQtuyRVPBwXq5PLpTWV.jpg"), aliases: ["TV+"] }
];

export function staticProviderInfo(name: string): ProviderInfo | null {
  const normalized = name.toLocaleLowerCase("tr");
  const match = staticProviderLogos.find((provider) =>
    provider.aliases.some((alias) => alias.toLocaleLowerCase("tr") === normalized)
  );
  if (!match) return null;
  return { id: match.id, name: match.name, logoUrl: match.logoUrl };
}

export function providerInfosForNames(names: string[]) {
  const unique = new Map<string, ProviderInfo>();
  for (const name of names) {
    const provider = staticProviderInfo(name);
    if (provider) unique.set(provider.name, provider);
  }
  return [...unique.values()];
}

function normalizeProviders(response: WatchProviderResponse, country: string) {
  const entry = response.results?.[country];
  const providers = [...(entry?.flatrate ?? []), ...(entry?.rent ?? []), ...(entry?.buy ?? [])];
  const unique = new Map<number, ProviderInfo>();

  for (const provider of providers) {
    unique.set(provider.provider_id, {
      id: provider.provider_id,
      name: provider.provider_name,
      logoUrl: logo(provider.logo_path)
    });
  }

  return [...unique.values()].slice(0, 5);
}

export class TmdbProviderService implements ProviderService {
  async getMovieProviders(movieId: number, country = "TR") {
    const response = await tmdbFetch<WatchProviderResponse>(`/movie/${movieId}/watch/providers`, {});
    return normalizeProviders(response, country);
  }

  async getTvProviders(tvId: number, country = "TR") {
    const response = await tmdbFetch<WatchProviderResponse>(`/tv/${tvId}/watch/providers`, {});
    return normalizeProviders(response, country);
  }
}

export const providerService: ProviderService = new TmdbProviderService();
