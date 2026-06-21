import { CatalogPage } from "@/components/catalog-page";
import { createMetadata } from "@/lib/seo";
import { getHomeContent } from "@/lib/tmdb-content";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Filmler",
  description: "TMDb verisiyle popüler, vizyonda, yakında ve yüksek puanlı film kataloğu."
});

export default async function MoviesPage() {
  const content = await getHomeContent();
  const items = [...content.trending, ...content.nowPlaying, ...content.popular, ...content.editorPicks, ...content.upcoming]
    .filter((item, index, list) => list.findIndex((candidate) => candidate.slug === item.slug) === index)
    .filter((item) => item.type === "movie");

  return (
    <CatalogPage
      title="Filmler"
      description="Popüler filmler, vizyondaki yapımlar, yakında gelecek başlıklar, fragmanlar, oyuncular ve platform/bilet bilgileriyle canlı katalog."
      items={items}
    />
  );
}
