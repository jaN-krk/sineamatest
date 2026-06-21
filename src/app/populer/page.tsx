import { CatalogPage } from "@/components/catalog-page";
import { createMetadata } from "@/lib/seo";
import { getHomeContent } from "@/lib/tmdb-content";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Popüler İçerikler",
  description: "Bugün popüler filmler ve diziler. TMDb trend verisiyle güncellenir."
});

export default async function PopularPage() {
  const content = await getHomeContent();
  const items = [...content.trending, ...content.series, ...content.popular]
    .filter((item, index, list) => list.findIndex((candidate) => candidate.slug === item.slug) === index)
    .sort((a, b) => b.rating - a.rating);

  return (
    <CatalogPage
      title="Popüler İçerikler"
      description="Bugün aranan, yüksek puan alan ve trend olan film/dizi başlıkları. Veriler TMDb trend ve popüler listelerinden gelir."
      items={items}
    />
  );
}
