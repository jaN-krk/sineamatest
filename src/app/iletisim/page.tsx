import { SimplePage } from "@/components/simple-page";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ title: "İletişim" });

export default function ContactPage() {
  return <SimplePage title="İletişim"><p>Editoryal öneri, lisans bildirimi ve iş birlikleri için hello@cinescopetr.local adresi kullanılabilir.</p></SimplePage>;
}
