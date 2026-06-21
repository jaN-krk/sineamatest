import { notFound } from "next/navigation";
import { ProgrammaticPage } from "@/components/programmatic-page";
import { allMovies, findMedia } from "@/lib/demo-data";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return allMovies.map((movie) => ({ slug: movie.slug })); }

export async function generateMetadata({ params }: Props) {
  const item = findMedia((await params).slug);
  return createMetadata({ title: item ? `${item.title} sonu ne demek?` : "Son açıklaması", description: item ? `${item.title} finali ve spoilerlı son açıklaması.` : undefined });
}

export default async function Page({ params }: Props) {
  const item = findMedia((await params).slug);
  if (!item || item.type === "series") notFound();
  return <ProgrammaticPage item={item} variant="ending" />;
}
