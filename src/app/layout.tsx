import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/footer";
import { FeedbackWidget } from "@/components/feedback-widget";
import { JsonLd } from "@/components/json-ld";
import { Navbar } from "@/components/navbar";
import { RouteChrome } from "@/components/route-chrome";
import { ThemeProvider } from "@/components/theme-provider";
import { createMetadata, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = createMetadata();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <RouteChrome navbar={<Navbar />} footer={<Footer />} feedback={<FeedbackWidget />}>
            {children}
          </RouteChrome>
          <JsonLd data={organizationJsonLd()} />
          <JsonLd data={websiteJsonLd()} />
        </ThemeProvider>
      </body>
    </html>
  );
}
