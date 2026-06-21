import { NowPlayingExperience } from "@/components/now-playing-experience";
import { createMetadata } from "@/lib/seo";
import { getHomeContent } from "@/lib/tmdb-content";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Vizyondaki Filmler",
  description: "Türkiye'de sinemada olan filmler, bilet sayfaları, salonlar, özel formatlar ve yakın sinema seçenekleri."
});

export default async function NowPlayingPage() {
  const content = await getHomeContent();
  return <NowPlayingExperience items={content.nowPlaying} />;
}
