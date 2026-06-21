import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CastGrid } from "@/components/cast-grid";
import { allMovies } from "@/lib/demo-data";
import { createMetadata } from "@/lib/seo";
import { getMovieBySlugOrFallback } from "@/lib/tmdb-content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allMovies.map((movie) => ({ slug: movie.slug }));
}

export async function generateMetadata({ params }: Props) {
  const item = await getMovieBySlugOrFallback((await params).slug);
  return createMetadata({
    title: item ? `${item.title} oyuncuları` : "Oyuncular",
    description: item ? `${item.title} oyuncuları ve karakterleri.` : undefined
  });
}

export default async function Page({ params }: Props) {
  const item = await getMovieBySlugOrFallback((await params).slug);
  if (!item || item.type === "series") notFound();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Filmler", href: "/filmler" },
          { label: item.title, href: `/film/${item.slug}` },
          { label: "Oyuncular" }
        ]}
      />
      <section className="premium-shell py-10">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-black uppercase tracking-wide text-primary">Oyuncu kadrosu</p>
          <h1 className="mt-3 text-4xl font-black tracking-[-0.04em] text-[#111111] dark:text-white md:text-6xl">
            {item.title} oyuncuları
          </h1>
          <p className="mt-4 text-base leading-8 text-[#555555] dark:text-white/62">
            Başrol, yan karakter ve karakter bağlantılarını görsellerle birlikte incele.
          </p>
        </div>
        <CastGrid members={item.castProfiles} />
      </section>
    </>
  );
}
