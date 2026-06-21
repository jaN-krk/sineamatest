import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clapperboard, Newspaper, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getBlogArticles } from "@/lib/blog-service";
import { createMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Film Haberleri, Dizi Gündemi ve Sinema Blogu",
  description: "Güncel film haberleri, dizi gündemi, vizyon duyuruları, fragmanlar, oyuncu gelişmeleri ve izleme önerileri."
});

const searchTopics = ["vizyona giren filmler", "yakında çıkacak diziler", "hangi platformda", "fragman haberleri", "oyuncu kadrosu", "çocuk filmleri"];

export default async function BlogPage() {
  const articles = await getBlogArticles();
  const featured = articles[0];

  return (
    <main className="bg-white text-[#111111] dark:bg-black dark:text-white">
      <section className="relative -mt-[72px] overflow-hidden bg-[#08080A] pt-[calc(6rem+72px)] text-white">
        {featured?.coverUrl ? <Image src={featured.coverUrl} alt="" fill sizes="100vw" className="object-cover opacity-30" priority /> : null}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.94),rgba(0,0,0,.68),rgba(0,0,0,.26)),linear-gradient(0deg,#08080A,transparent_52%)]" />
        <div className="premium-shell relative grid min-h-[460px] items-end gap-8 pb-12 md:grid-cols-[1fr_360px]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[11px] font-black uppercase tracking-wide">
              <Newspaper className="h-4 w-4" />
              Film haberleri ve gündem
            </p>
            <h1 className="mt-5 max-w-4xl text-[46px] font-black leading-[1] tracking-[-0.045em] md:text-[72px]">
              Sinema ve dizi dünyasında bugün ne konuşuluyor?
            </h1>
            <p className="mt-5 max-w-2xl text-base font-semibold leading-7 text-white/72">
              Vizyon haberleri, platform gündemi, fragmanlar, oyuncu gelişmeleri ve izleme önerilerini tek yerde topluyoruz.
            </p>
          </div>
          <div className="rounded-[26px] bg-black/40 p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] backdrop-blur-xl">
            <p className="flex items-center gap-2 text-sm font-black">
              <Search className="h-4 w-4 text-primary" />
              En çok arananlar
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {searchTopics.map((topic) => (
                <span key={topic} className="rounded-full bg-white/10 px-3 py-2 text-xs font-black text-white">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="premium-shell py-12">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <article
              id={article.slug}
              key={article.slug}
              className={index === 0 ? "group overflow-hidden rounded-[28px] border border-black/8 bg-white shadow-[0_22px_70px_rgba(17,17,17,.10)] md:col-span-2 dark:border-white/10 dark:bg-[#0B0B0B]" : "group overflow-hidden rounded-[24px] border border-black/8 bg-white shadow-[0_16px_48px_rgba(17,17,17,.07)] dark:border-white/10 dark:bg-[#0B0B0B]"}
            >
              <div className="relative aspect-[16/8] overflow-hidden bg-[#111111]">
                {article.coverUrl ? <Image src={article.coverUrl} alt="" fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover transition duration-700 group-hover:scale-[1.04]" /> : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/18 to-transparent" />
              </div>
              <div className="p-5">
                <Badge variant="outline">{article.category}</Badge>
                <h2 className="mt-3 text-[24px] font-black leading-tight tracking-[-0.035em]">{article.title}</h2>
                <p className="mt-3 text-sm leading-6 text-[#555555] dark:text-white/62">{article.excerpt}</p>
                <Link href={`/blog/${article.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-black text-primary">
                  Haberi oku
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="premium-shell pb-14">
        <div className="rounded-[28px] bg-[#111111] p-7 text-white">
          <Clapperboard className="h-6 w-6 text-primary" />
          <h2 className="mt-4 text-[30px] font-black tracking-[-0.04em]">Vizyon, platform ve oyuncu gündemini tek akışta takip et.</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-white/64">
            Haberler ayrı sayfalarda açılır; admin panelden kapak görseli, yayın zamanı ve SEO açıklamasıyla yeni yazı eklenebilir.
          </p>
        </div>
      </section>
    </main>
  );
}
