import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/utils";

export const siteConfig = {
  name: "CineScope TR",
  description:
    "Film, dizi ve anime rehberleri; son açıklamaları, gerçek hikaye karşılaştırmaları, izleme sıraları ve aile uygunluğu.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
};

type SeoInput = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image = "/og.png",
  noIndex = false
}: SeoInput = {}): Metadata {
  const canonical = absoluteUrl(path);
  const finalTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;

  return {
    title: finalTitle,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: finalTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: "tr_TR",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: finalTitle }]
    },
    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description,
      images: [image]
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined
    }
  };
}

export function jsonLd(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c")
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/logo.svg")
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/arama?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };
}
