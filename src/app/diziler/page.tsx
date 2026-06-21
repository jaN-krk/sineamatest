import { CatalogPage } from "@/components/catalog-page";
import { createMetadata } from "@/lib/seo";
import { getHomeContent } from "@/lib/tmdb-content";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Diziler",
  description: "TMDb verisiyle popüler ve yakında başlayacak diziler."
});

export default async function SeriesPage() {
  const content = await getHomeContent();
  const items = [...content.series, ...content.upcomingSeries]
    .filter((item, index, list) => list.findIndex((candidate) => candidate.slug === item.slug) === index)
    .filter((item) => item.type === "series");

  return (
    <CatalogPage
      title="Diziler"
      description="Popüler diziler, yeni başlayacak seriler, oyuncular, karakterler ve platform bilgileriyle canlı dizi kataloğu."
      items={items}
    />
  );
}
