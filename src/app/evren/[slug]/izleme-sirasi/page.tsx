import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { allMovies, watchOrders } from "@/lib/demo-data";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return watchOrders.map((order) => ({ slug: order.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const order = watchOrders.find((item) => item.slug === slug);
  return createMetadata({ title: order?.title ?? "İzleme sırası", description: order?.description });
}

export default async function WatchOrderPage({ params }: Props) {
  const { slug } = await params;
  const order = watchOrders.find((item) => item.slug === slug);
  if (!order) notFound();
  const items = order.items.map((slug) => allMovies.find((movie) => movie.slug === slug)).filter(Boolean);

  return (
    <>
      <Breadcrumbs items={[{ label: "Film Evreni" }, { label: order.title }]} />
      <section className="container py-10">
        <Badge>İzleme sırası</Badge>
        <h1 className="mt-4 text-4xl font-black tracking-tight">{order.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">{order.description}</p>
        <div className="mt-8 grid gap-4">
          {items.map((movie, index) =>
            movie ? (
              <Card key={movie.slug}>
                <CardHeader>
                  <CardTitle>{index + 1}. {movie.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap items-center justify-between gap-3">
                  <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{movie.summary}</p>
                  <Link className="text-sm font-semibold text-primary" href={`/film/${movie.slug}`}>Detaya git</Link>
                </CardContent>
              </Card>
            ) : null
          )}
        </div>
      </section>
    </>
  );
}
