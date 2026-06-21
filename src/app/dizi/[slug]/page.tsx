import { notFound } from "next/navigation";
import { MediaDetail } from "@/components/media-detail";
import { series } from "@/lib/demo-data";
import { createMetadata } from "@/lib/seo";
import { getTvBySlugOrFallback } from "@/lib/tmdb-content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return series.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await getTvBySlugOrFallback(slug);
  if (!item) return createMetadata({ title: "Dizi bulunamadı" });
  return createMetadata({
    title: `${item.title} dizisi`,
    description: `${item.title} karakterleri, sezon bilgileri, benzer diziler ve aile uygunluğu.`,
    path: `/dizi/${item.slug}`,
    image: item.backdrop
  });
}

export default async function SeriesDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = await getTvBySlugOrFallback(slug);
  if (!item || item.type === "movie") notFound();
  return <MediaDetail item={item} />;
}
