import { PersonDetail } from "@/components/person-detail";
import { people } from "@/lib/demo-data";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return people.filter((person) => person.role === "Oyuncu").map((person) => ({ slug: person.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const person = people.find((item) => item.slug === slug);
  return createMetadata({ title: person ? `${person.name} filmleri ve biyografisi` : "Oyuncu" });
}

export default async function ActorPage({ params }: Props) {
  const { slug } = await params;
  return <PersonDetail slug={slug} kind="oyuncu" />;
}
