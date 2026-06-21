import { Suspense } from "react";
import { LoginForm } from "@/components/auth-forms";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({ title: "Admin Girişi", noIndex: true });

export default function AdminLoginPage() {
  return <section className="container py-12"><Suspense><LoginForm admin /></Suspense></section>;
}
