import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { allMovies, series } from "@/lib/demo-data";
import { createMetadata } from "@/lib/seo";
import { slugify } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

const characters = [...allMovies, ...series].flatMap((item) =>
  item.characters.map((character) => ({ slug: slugify(character), name: character, item }))
);

export function generateStaticParams() {
  return characters.map((character) => ({ slug: character.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const character = characters.find((item) => item.slug === slug);
  return createMetadata({ title: character ? `${character.name} karakter analizi` : "Karakter" });
}

export default async function CharacterPage({ params }: Props) {
  const { slug } = await params;
  const character = characters.find((item) => item.slug === slug);
  if (!character) notFound();
  return (
    <>
      <Breadcrumbs items={[{ label: "Karakterler" }, { label: character.name }]} />
      <section className="container py-10">
        <h1 className="text-4xl font-black">{character.name}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
          {character.name}, {character.item.title} içinde ana çatışmayı görünür kılan karakterlerden biridir.
          Bu sayfa karakter ilişkileri, motivasyon ve ilgili oyuncu bağlantıları için hazırlanmıştır.
        </p>
        <Card className="mt-8">
          <CardHeader><CardTitle>Görüldüğü İçerik</CardTitle></CardHeader>
          <CardContent>{character.item.title} · {character.item.year}</CardContent>
        </Card>
      </section>
    </>
  );
}
