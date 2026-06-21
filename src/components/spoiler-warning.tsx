import { AlertTriangle } from "lucide-react";

export function SpoilerWarning() {
  return (
    <div className="rounded-lg border border-primary/25 bg-primary/5 p-4 text-sm">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 text-primary" />
        <p>
          Bu bölüm spoiler içerir. Filmi veya ilgili sezonu izlemediyseniz önce spoilersız inceleme
          sekmesine dönmeniz daha doğru olur.
        </p>
      </div>
    </div>
  );
}
