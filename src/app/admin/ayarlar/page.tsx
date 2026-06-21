import { AdminShell } from "@/components/admin-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default function AdminSettingsPage() {
  return (
    <AdminShell title="Site Ayarları">
      <Card>
        <CardHeader><CardTitle>Bakım Modu</CardTitle></CardHeader>
        <CardContent className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">Bakım modu SiteSetting modeli üzerinden saklanacak şekilde hazırlanmıştır.</p>
          <Button variant="outline">Aç/Kapat</Button>
        </CardContent>
      </Card>
    </AdminShell>
  );
}
