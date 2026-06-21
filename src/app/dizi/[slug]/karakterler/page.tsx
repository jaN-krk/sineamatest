import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CastGrid } from "@/components/cast-grid";
import { series } from "@/lib/demo-data";
import { createMetadata } from "@/lib/seo";
import { getTvBySlugOrFallback } from "@/lib/tmdb-content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return series.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const item = await getTvBySlugOrFallback((await params).slug);
  return createMetadata({
    title: item ? `${item.title} karakterleri` : "Dizi karakterleri",
    description: item ? `${item.title} karakterleri, oyuncuları ve ilişkileri.` : undefined
  });
}

export default async function Page({ params }: Props) {
  const item = await getTvBySlugOrFallback((await params).slug);
  if (!item || item.type === "movie") notFound();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Diziler", href: "/diziler" },
          { label: item.title, href: `/dizi/${item.slug}` },
          { label: "Karakterler" }
        ]}
      />
      <section className="premium-shell py-10">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-black uppercase tracking-wide text-primary">Karakter rehberi</p>
          <h1 className="mt-3 text-4xl font-black tracking-[-0.04em] text-[#111111] dark:text-white md:text-6xl">
            {item.title} karakterleri
          </h1>
          <p className="mt-4 text-base leading-8 text-[#555555] dark:text-white/62">
            Oyuncuları, canlandırdıkları karakterleri ve ana kadroyu görsellerle incele.
          </p>
        </div>
        <CastGrid members={item.castProfiles} />
      </section>
    </>
  );
}
