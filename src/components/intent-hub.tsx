import Image from "next/image";
import Link from "next/link";

const intents = [
  {
    title: "Nerede izlenir?",
    text: "Platform, sinema ve bilet bağlantılarını aynı karar ekranında gör.",
    href: "/populer",
    signal: "Platform",
    image: "https://image.tmdb.org/t/p/original/vjMvFSmGUxEtqVdaZgvFee9XkZl.jpg",
    className: "md:col-span-2 md:row-span-2 min-h-[430px]"
  },
  {
    title: "Bugün sinemada ne var?",
    text: "Vizyondaki filmi seans, salon ve özel format bilgisiyle karşılaştır.",
    href: "/vizyonda",
    signal: "Vizyon",
    image: "https://image.tmdb.org/t/p/original/9nhjGaFLKtddDPtPaX5EmKqsWdH.jpg",
    className: "min-h-[250px]"
  },
  {
    title: "Çocukla izlenir mi?",
    text: "Aile uygunluğu, yaş sınırı ve tempo bilgisini hızlıca oku.",
    href: "/filmler",
    signal: "Aile",
    image: "https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg",
    className: "min-h-[250px]"
  },
  {
    title: "Benzer ne izlerim?",
    text: "Sevdiğin yapımın hissine göre film veya dizi önerisi al.",
    href: "/#akilli-oneri",
    signal: "AI",
    image: "https://image.tmdb.org/t/p/original/8rpDcsfLJypbO6vREc0547VKqEv.jpg",
    className: "md:col-span-2 min-h-[250px]"
  }
];

export function IntentHub() {
  return (
    <section className="premium-shell py-12">
      <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[12px] font-black uppercase tracking-wide text-primary">İnsanlar en çok bunu arıyor</p>
          <h2 className="mt-2 max-w-3xl text-[34px] font-black leading-tight tracking-[-0.045em] text-[#111111] md:text-[46px] dark:text-white">
            Film seçmeden önce cevap aranan karar soruları.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-[#555555] dark:text-white/62">
          Arama niyetlerini tek tek sayfa linkine çevirdik: izleme yeri, sinema, aile uygunluğu ve benzer öneriler.
        </p>
      </div>

      <div className="grid auto-rows-fr gap-4 md:grid-cols-4">
        {intents.map((intent, index) => (
          <Link
            key={intent.title}
            href={intent.href}
            className={`group relative overflow-hidden rounded-[30px] bg-[#111111] p-6 text-white shadow-[0_22px_62px_rgba(17,17,17,0.14)] ${intent.className}`}
          >
            <Image src={intent.image} alt="" fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover opacity-78 transition duration-700 group-hover:scale-[1.045]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/56 to-black/8" />
            <div className="relative flex h-full min-h-[inherit] flex-col">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-black/40 px-3 py-1.5 text-[11px] font-black uppercase tracking-wide backdrop-blur">{intent.signal}</span>
                <span className="text-[34px] font-black leading-none text-white/20">0{index + 1}</span>
              </div>
              <div className="mt-auto">
                <h3 className={index === 0 ? "max-w-xl text-[42px] font-black leading-[1] tracking-[-0.05em]" : "max-w-sm text-[27px] font-black leading-tight tracking-[-0.04em]"}>
                  {intent.title}
                </h3>
                <p className="mt-3 max-w-md text-sm font-semibold leading-6 text-white/72">{intent.text}</p>
                <span className="mt-5 inline-flex text-xs font-black text-white transition duration-300 group-hover:translate-x-1">Aç ve keşfet</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
