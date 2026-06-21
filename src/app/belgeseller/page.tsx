import { CatalogPage } from "@/components/catalog-page";
import { series } from "@/lib/demo-data";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Belgeseller",
  description: "Belgesel önerileri, gerçek hikaye bağlantıları ve aile uygunluğu."
});

export default function DocumentariesPage() {
  return (
    <CatalogPage
      title="Belgeseller"
      description="Gerçek hikaye, çekim yerleri ve aile uygunluğu aramalarına cevap veren belgesel seçkileri."
      items={series.filter((item) => item.type === "documentary")}
    />
  );
}
