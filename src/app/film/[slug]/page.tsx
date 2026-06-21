import { notFound } from "next/navigation";
import { MediaDetail } from "@/components/media-detail";
import { allMovies } from "@/lib/demo-data";
import { createMetadata } from "@/lib/seo";
import { getMovieBySlugOrFallback } from "@/lib/tmdb-content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allMovies.map((movie) => ({ slug: movie.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await getMovieBySlugOrFallback(slug);
  if (!item) return createMetadata({ title: "Film bulunamadı" });
  return createMetadata({
    title: `${item.title} filmi`,
    description: `${item.title} konusu, oyuncuları, sonu, aile uygunluğu ve benzer film önerileri.`,
    path: `/film/${item.slug}`,
    image: item.backdrop
  });
}

export default async function FilmPage({ params }: Props) {
  const { slug } = await params;
  const item = await getMovieBySlugOrFallback(slug);
  if (!item || item.type === "series") notFound();
  return <MediaDetail item={item} />;
}
