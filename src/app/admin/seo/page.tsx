import { revalidatePath } from "next/cache";
import Image from "next/image";
import { AdminShell } from "@/components/admin-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createBlogArticle, getBlogArticles } from "@/lib/blog-service";

export const dynamic = "force-dynamic";

async function publishBlog(formData: FormData) {
  "use server";
  const scheduledAt = String(formData.get("scheduledAt") || "");
  await createBlogArticle({
    title: String(formData.get("title") || ""),
    excerpt: String(formData.get("excerpt") || ""),
    body: String(formData.get("body") || ""),
    category: String(formData.get("category") || "Haber"),
    coverUrl: String(formData.get("coverUrl") || "") || null,
    published: String(formData.get("published") || "") === "on",
    scheduledAt: scheduledAt || null
  });
  revalidatePath("/blog");
  revalidatePath("/admin/seo");
}

export default async function AdminSeoPage() {
  const articles = await getBlogArticles(true);

  return (
    <AdminShell title="SEO ve Blog Yönetimi">
      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Blog yazısı ekle</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={publishBlog} className="grid gap-4">
              <Input name="title" placeholder="Başlık: Örn. Superman 2026 vizyona ne zaman giriyor?" required />
              <Input name="category" placeholder="Kategori: Haber, Vizyon, Dizi Gündemi, Aile" defaultValue="Haber" />
              <Input name="coverUrl" placeholder="Kapak görseli URL" />
              <Textarea name="excerpt" placeholder="Kısa açıklama / SEO spotu" className="min-h-24" required />
              <Textarea name="body" placeholder="Yazı içeriği" className="min-h-44" required />
              <div className="grid gap-3 rounded-[16px] bg-[#F7F7F7] p-3 dark:bg-white/5">
                <label className="grid gap-1 text-sm font-bold text-[#555555] dark:text-white/70">
                  Planlı yayın zamanı
                  <Input name="scheduledAt" type="datetime-local" className="bg-white dark:bg-black" />
                </label>
                <p className="text-xs leading-5 text-[#777777] dark:text-white/52">
                  Tarih seçersen yazı taslak olarak kaydedilir ve planlanan zaman admin akışında görünür. Tarih boşsa “Hemen yayına al” seçimi geçerli olur.
                </p>
              </div>
              <label className="flex items-center gap-2 text-sm font-bold text-[#555555] dark:text-white/70">
                <input name="published" type="checkbox" defaultChecked />
                Hemen yayına al
              </label>
              <Button type="submit" className="rounded-[14px]">Yazıyı kaydet</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Yayın akışı</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {articles.map((article) => (
              <article key={article.slug} className="grid gap-4 rounded-[18px] border border-black/8 bg-white p-3 dark:border-white/10 dark:bg-[#101010] md:grid-cols-[116px_1fr]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-[#111111]">
                  {article.coverUrl ? <Image src={article.coverUrl} alt="" fill sizes="116px" className="object-cover" /> : null}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-black text-primary">{article.category}</span>
                    <span className="rounded-full bg-[#F4F4F4] px-2.5 py-1 text-[11px] font-black text-[#555555] dark:bg-white/8 dark:text-white/62">
                      {article.scheduledAt ? "Planlandı" : article.published ? "Yayında" : "Taslak"}
                    </span>
                    {article.scheduledAt ? (
                      <span className="rounded-full bg-[#F4F4F4] px-2.5 py-1 text-[11px] font-black text-[#555555] dark:bg-white/8 dark:text-white/62">
                        {new Intl.DateTimeFormat("tr-TR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(article.scheduledAt))}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 truncate text-base font-black">{article.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#666666] dark:text-white/58">{article.excerpt}</p>
                </div>
              </article>
            ))}
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}
