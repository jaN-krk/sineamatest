import { CatalogPage } from "@/components/catalog-page";
import { series } from "@/lib/demo-data";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Anime",
  description: "Anime önerileri, karakter rehberleri ve izleme sıraları."
});

export default function AnimePage() {
  return (
    <CatalogPage
      title="Anime"
      description="Anime evrenleri, karakterler, sezon sıraları ve benzer içerikler için SEO odaklı katalog."
      items={series.filter((item) => item.type === "anime")}
    />
  );
}
