import { CatalogPage } from "@/components/catalog-page";
import { createMetadata } from "@/lib/seo";
import { getHomeContent } from "@/lib/tmdb-content";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Yakında",
  description: "Yakında çıkacak filmler ve yeni başlayacak diziler. TMDb upcoming ve discover/tv verisiyle güncellenir."
});

export default async function UpcomingPage() {
  const content = await getHomeContent();

  return (
    <CatalogPage
      title="Yakında"
      description="Yakında vizyona girecek filmler ve ilk yayın tarihi yaklaşan diziler. Fragman, oyuncu ve takip listesi aksiyonları detay sayfalarında çalışır."
      items={[...content.upcoming, ...content.upcomingSeries]}
    />
  );
}
