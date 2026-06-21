import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { allMovies, people } from "@/lib/demo-data";

export function PersonDetail({ slug, kind }: { slug: string; kind: "oyuncu" | "yonetmen" }) {
  const person = people.find((item) => item.slug === slug && (kind === "yonetmen" ? item.role === "Yönetmen" : item.role === "Oyuncu"));
  if (!person) notFound();
  const known = allMovies.filter((movie) => person.knownFor.includes(movie.title));

  return (
    <>
      <Breadcrumbs items={[{ label: kind === "yonetmen" ? "Yönetmenler" : "Oyuncular" }, { label: person.name }]} />
      <section className="container grid gap-8 py-8 md:grid-cols-[260px_1fr]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-premium">
          <Image src={person.image} alt={person.name} fill sizes="260px" className="object-cover" />
        </div>
        <div>
          <Badge>{person.role}</Badge>
          <h1 className="mt-4 text-4xl font-black tracking-tight">{person.name}</h1>
          <p className="mt-2 text-muted-foreground">{person.country}</p>
          <p className="mt-6 max-w-3xl text-lg leading-8">{person.bio}</p>
          <Card className="mt-8">
            <CardHeader><CardTitle>Filmografi</CardTitle></CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-3">
              {known.map((movie) => (
                <div key={movie.slug} className="rounded-md border bg-muted/35 p-3">
                  <p className="font-semibold">{movie.title}</p>
                  <p className="text-sm text-muted-foreground">{movie.year} · {movie.genres.join(", ")}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
