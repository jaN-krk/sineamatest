import Link from "next/link";
import { ArrowRight, Clapperboard, MapPin, Newspaper, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const columns = [
  {
    title: "Keşfet",
    links: [
      ["Filmler", "/filmler"],
      ["Diziler", "/diziler"],
      ["Popüler", "/populer"],
      ["Vizyonda", "/vizyonda"],
      ["Yakında", "/yakinda"]
    ]
  },
  {
    title: "Blog",
    links: [
      ["Film haberleri", "/blog"],
      ["Vizyon gündemi", "/blog"],
      ["Oyuncu haberleri", "/blog"],
      ["Çekim yerleri", "/blog"],
      ["Çocuk filmleri", "/filmler"]
    ]
  },
  {
    title: "Hesap",
    links: [
      ["Giriş", "/giris"],
      ["Kayıt", "/kayit"],
      ["Favoriler", "/favoriler"],
      ["İzlediklerim", "/izlediklerim"],
      ["İzleyeceklerim", "/izleyeceklerim"]
    ]
  }
];

const highlights = [
  ["Vizyon", "Sinemadaki filmleri ve bilet bağlantılarını bul.", Clapperboard],
  ["Yakın salon", "Konuma göre salon ve harita bağlantılarını karşılaştır.", MapPin],
  ["Akıllı arama", "Ne izleyeceğini film hissine göre keşfet.", Search],
  ["Blog", "Film haberleri, platform gündemi ve oyuncu yazılarını oku.", Newspaper]
] as const;

export function Footer() {
  return (
    <footer className="bg-[#0B0B0B] text-white">
      <div className="premium-shell py-14">
        <div className="grid gap-6 rounded-[28px] bg-white/[0.035] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.24)] md:grid-cols-[1.25fr_0.75fr] md:p-8">
          <div>
            <p className="text-[26px] font-black tracking-[-0.04em]">
              Cine<span className="text-primary">Scope</span>
            </p>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-white/68">
              Amacımız film ve dizi seçimini kolaylaştırmak: vizyondaki yapımı, yakın sinemayı, bilet bağlantısını,
              oyuncuları, fragmanı ve güncel film haberlerini tek yerde topluyoruz.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {highlights.map(([title, text, Icon]) => (
                <div key={title} className="rounded-[18px] bg-white/[0.045] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
                  <Icon className="h-4 w-4 text-primary" />
                  <p className="mt-3 text-sm font-black">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-white/56">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-end gap-3">
            <Button asChild className="h-12 rounded-[14px]">
              <Link href="/vizyonda">
                Sinemada Ne Var?
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-12 rounded-[14px] border-transparent bg-white/8 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] hover:bg-primary hover:text-white">
              <Link href="/kayit">Ücretsiz Hesap Oluştur</Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-wide text-white">CineScope farkı</p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/58">
              Sadece katalog değil; karar verme, sinema bileti, yakın salon, özel format, öneri, blog ve haber akışı. Korsan yayın linki içermez.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-black uppercase tracking-wide text-white">{column.title}</p>
              <div className="mt-4 grid gap-3 text-sm text-white/62">
                {column.links.map(([label, href]) => (
                  <Link key={href + label} href={href} className="transition hover:text-white">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/8 pt-6 text-xs text-white/48 md:flex-row md:items-center md:justify-between">
          <p>© 2026 CineScope TR. Tüm hakları saklıdır.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/gizlilik-politikasi" className="hover:text-white">Gizlilik Politikası</Link>
            <Link href="/kullanim-sartlari" className="hover:text-white">Kullanım Şartları</Link>
            <Link href="/kvkk" className="hover:text-white">KVKK</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
