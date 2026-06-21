import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth-forms";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ title: "Giri\u015f" });

export default function LoginPage() {
  return (
    <section className="relative -mt-[72px] min-h-screen overflow-hidden bg-[#08080A] pt-[92px] text-white md:pt-[120px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(185,28,28,0.30),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(255,255,255,0.11),transparent_28%),linear-gradient(135deg,#08080A,#151517_48%,#08080A)]" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 to-transparent" />

      <div className="premium-shell relative grid min-h-[calc(100vh-92px)] items-start gap-7 py-5 md:min-h-[calc(100vh-120px)] md:items-center md:py-10 lg:grid-cols-[minmax(0,1fr)_460px]">
        <div className="order-2 max-w-2xl lg:order-1">
          <p className="text-[12px] font-black uppercase tracking-wide text-primary">CineScope hesab&#305;</p>
          <h1 className="mt-3 text-[34px] font-black leading-[0.96] tracking-[-0.055em] md:mt-4 md:text-[72px]">
            &#304;zleme kararlar&#305;n&#305; tek yerde tut.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/68 md:mt-5 md:text-lg md:leading-8">
            Favoriler, izlediklerim, listem ve sana &#246;zel &#246;neriler hesab&#305;nda saklan&#305;r. Nerede
            izleyece&#287;ini, sinemada olup olmad&#305;&#287;&#305;n&#305; ve sana uygun mu sorusunu daha h&#305;zl&#305;
            &#231;&#246;zersin.
          </p>
          <div className="mt-5 grid gap-3 text-sm font-semibold text-white/82 sm:grid-cols-3 md:mt-7">
            <span className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 backdrop-blur">Favori listeleri</span>
            <span className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 backdrop-blur">Ak&#305;ll&#305; &#246;neriler</span>
            <span className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 backdrop-blur">Yasal izleme yollar&#305;</span>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <Suspense>
            <LoginForm />
          </Suspense>
          <p className="mt-4 text-center text-sm text-white/66">
            Hesab&#305;n&#305;z yok mu?{" "}
            <Link href="/kayit" className="font-bold text-primary transition hover:text-white">
              Kay&#305;t olun
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
