import { getBlogArticles } from "@/lib/blog-service";
import { siteConfig } from "@/lib/seo";

export async function GET() {
  const articles = await getBlogArticles();
  const items = articles
    .map(
      (article) => `
      <item>
        <title><![CDATA[${article.title}]]></title>
        <description><![CDATA[${article.excerpt}]]></description>
        <link>${siteConfig.url}/blog/${article.slug}</link>
        <guid>${siteConfig.url}/blog/${article.slug}</guid>
      </item>`
    )
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8" ?>
    <rss version="2.0">
      <channel>
        <title>${siteConfig.name}</title>
        <link>${siteConfig.url}</link>
        <description>${siteConfig.description}</description>
        ${items}
      </channel>
    </rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } }
  );
}
