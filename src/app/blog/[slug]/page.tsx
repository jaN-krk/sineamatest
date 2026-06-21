import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Newspaper } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getBlogArticle, getBlogArticles } from "@/lib/blog-service";
import { createMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getBlogArticle(slug);
  if (!article) return createMetadata({ title: "Blog" });
  return createMetadata({
    title: article.title,
    description: article.excerpt,
    image: article.coverUrl || undefined
  });
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getBlogArticle(slug);
  if (!article) notFound();

  const related = (await getBlogArticles()).filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <main className="bg-white text-[#111111] dark:bg-black dark:text-white">
      <section className="relative -mt-[72px] overflow-hidden bg-[#08080A] pt-[120px] text-white md:pt-[150px]">
        {article.coverUrl ? <Image src={article.coverUrl} alt="" fill sizes="100vw" priority className="object-cover opacity-36" /> : null}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.95),rgba(0,0,0,.70),rgba(0,0,0,.32)),linear-gradient(0deg,#08080A,transparent_58%)]" />
        <div className="premium-shell relative pb-14">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-black text-white/72 transition hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Bloga dön
          </Link>
          <div className="mt-10 max-w-4xl">
            <Badge className="rounded-full">{article.category}</Badge>
            <h1 className="mt-5 text-[42px] font-black leading-[1.02] tracking-[-0.05em] md:text-[72px]">{article.title}</h1>
            <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-white/72">{article.excerpt}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm font-bold text-white/58">
              <span className="inline-flex items-center gap-2">
                <Newspaper className="h-4 w-4 text-primary" />
                CineScope Blog
              </span>
              {article.createdAt ? (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  {new Intl.DateTimeFormat("tr-TR", { dateStyle: "medium" }).format(new Date(article.createdAt))}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="premium-shell grid gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_340px]">
        <article className="rounded-[28px] border border-black/6 bg-white p-6 shadow-[0_18px_55px_rgba(17,17,17,0.07)] dark:border-white/10 dark:bg-[#0B0B0B] md:p-9">
          <div className="prose prose-neutral max-w-none text-[17px] leading-8 dark:prose-invert">
            {article.body.split(/\n{2,}/).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>

        <aside className="space-y-4">
          <div className="rounded-[24px] bg-[#111111] p-5 text-white">
            <p className="text-[12px] font-black uppercase tracking-wide text-primary">Sıradaki yazılar</p>
            <div className="mt-4 grid gap-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className="rounded-[18px] bg-white/[0.06] p-4 transition hover:bg-white/10">
                  <p className="text-sm font-black leading-5">{item.title}</p>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-white/58">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
