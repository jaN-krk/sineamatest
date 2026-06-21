import { SimplePage } from "@/components/simple-page";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ title: "Hakkımızda" });

export default function AboutPage() {
  return <SimplePage title="Hakkımızda"><p>CineScope TR, film ve dizi aramalarına hızlı cevap veren, ardından detaylı rehberlerle kullanıcıyı doğru içeriğe götüren bir platformdur.</p></SimplePage>;
}
