import { SimplePage } from "@/components/simple-page";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  return (
    <SimplePage title="Şifremi Unuttum">
      <form className="not-prose grid max-w-md gap-3">
        <Input type="email" placeholder="Email adresiniz" />
        <Button type="button">Sıfırlama bağlantısı gönder</Button>
      </form>
      <p>SMTP sağlayıcısı bağlandığında bu form güvenli token üretimiyle çalışacak şekilde ayrılmıştır.</p>
    </SimplePage>
  );
}
