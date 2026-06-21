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
