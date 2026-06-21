import Link from "next/link";
import { RegisterForm } from "@/components/auth-forms";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ title: "Kay\u0131t" });

export default function RegisterPage() {
  return (
    <section className="relative -mt-[72px] min-h-screen overflow-hidden bg-[#08080A] pt-[92px] text-white md:pt-[120px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_22%,rgba(185,28,28,0.30),transparent_32%),radial-gradient(circle_at_78%_12%,rgba(255,255,255,0.10),transparent_28%),linear-gradient(135deg,#08080A,#151517_48%,#08080A)]" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 to-transparent" />

      <div className="premium-shell relative grid min-h-[calc(100vh-92px)] items-start gap-7 py-5 md:min-h-[calc(100vh-120px)] md:items-center md:py-10 lg:grid-cols-[minmax(0,1fr)_460px]">
        <div className="order-2 max-w-2xl lg:order-1">
          <p className="text-[12px] font-black uppercase tracking-wide text-primary">Yeni hesap</p>
          <h1 className="mt-3 text-[34px] font-black leading-[0.96] tracking-[-0.055em] md:mt-4 md:text-[72px]">
            &#304;zleme zevkini hat&#305;rlayan bir profil olu&#351;tur.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/68 md:mt-5 md:text-lg md:leading-8">
            Watchlist, izledim, favoriler ve &#246;neriler ayn&#305; profilde birle&#351;ir. Mobilde de uygulama
            gibi h&#305;zl&#305; kullanaca&#287;&#305;n ki&#351;isel film alan&#305;n&#305; kur.
          </p>
          <div className="mt-5 grid gap-3 text-sm font-semibold text-white/82 sm:grid-cols-3 md:mt-7">
            <span className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 backdrop-blur">&#220;cretsiz hesap</span>
            <span className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 backdrop-blur">Profil resmi</span>
            <span className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 backdrop-blur">Ki&#351;isel liste</span>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <RegisterForm />
          <p className="mt-4 text-center text-sm text-white/66">
            Zaten hesab&#305;n&#305;z var m&#305;?{" "}
            <Link href="/giris" className="font-bold text-primary transition hover:text-white">
              Giri&#351; yap&#305;n
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
