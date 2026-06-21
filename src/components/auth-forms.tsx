"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { loginSchema, registerSchema } from "@/lib/security";

export function LoginForm({ admin = false }: { admin?: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const form = useForm<z.infer<typeof loginSchema>>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values: z.infer<typeof loginSchema>) {
    setError("");
    const result = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false
    });
    if (result?.error) {
      setError("Email veya \u015fifre hatal\u0131.");
      return;
    }
    router.push(searchParams.get("callbackUrl") || (admin ? "/admin" : "/profil"));
    router.refresh();
  }

  return (
    <Card className="mx-auto w-full max-w-md rounded-[28px] border border-black/8 bg-white p-1 text-[#111111] shadow-[0_28px_80px_rgba(0,0,0,0.28)]">
      <CardHeader className="space-y-2 px-6 pt-6">
        <CardTitle className="text-2xl font-black tracking-[-0.04em]">
          {admin ? "Admin Giri\u015fi" : "Giri\u015f Yap"}
        </CardTitle>
        <p className="text-sm leading-6 text-[#555555]">
          Hesab&#305;na gir, favorilerini ve izleme listeni kald&#305;&#287;&#305;n yerden y&#246;net.
        </p>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
          <Input
            type="email"
            placeholder="Email"
            className="h-12 rounded-2xl border-black/10 bg-[#F7F7F7] text-[#111111] placeholder:text-[#777777]"
            {...form.register("email")}
          />
          <Input
            type="password"
            placeholder="\u015eifre"
            className="h-12 rounded-2xl border-black/10 bg-[#F7F7F7] text-[#111111] placeholder:text-[#777777]"
            {...form.register("password")}
          />
          {error ? <p className="rounded-2xl bg-primary/10 px-4 py-3 text-sm font-semibold text-primary">{error}</p> : null}
          <Button type="submit" className="h-12 rounded-2xl font-black">
            Giri&#351; Yap
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const form = useForm<z.infer<typeof registerSchema>>({ resolver: zodResolver(registerSchema) });

  async function onSubmit(values: z.infer<typeof registerSchema>) {
    setMessage("");
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });
    const data = await response.json();
    if (!response.ok) {
      setMessage(data.error || "Kay\u0131t ba\u015far\u0131s\u0131z.");
      return;
    }
    await signIn("credentials", { email: values.email, password: values.password, redirect: false });
    router.push("/profil");
    router.refresh();
  }

  return (
    <Card className="mx-auto w-full max-w-md rounded-[28px] border border-black/8 bg-white p-1 text-[#111111] shadow-[0_28px_80px_rgba(0,0,0,0.28)]">
      <CardHeader className="space-y-2 px-6 pt-6">
        <CardTitle className="text-2xl font-black tracking-[-0.04em]">Kay&#305;t Ol</CardTitle>
        <p className="text-sm leading-6 text-[#555555]">
          Profilini olu&#351;tur; &#246;neriler, favoriler ve listeler tek hesapta toplans&#305;n.
        </p>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
          <Input
            placeholder="Ad soyad"
            className="h-12 rounded-2xl border-black/10 bg-[#F7F7F7] text-[#111111] placeholder:text-[#777777]"
            {...form.register("name")}
          />
          <Input
            type="email"
            placeholder="Email"
            className="h-12 rounded-2xl border-black/10 bg-[#F7F7F7] text-[#111111] placeholder:text-[#777777]"
            {...form.register("email")}
          />
          <Input
            type="password"
            placeholder="\u015eifre"
            className="h-12 rounded-2xl border-black/10 bg-[#F7F7F7] text-[#111111] placeholder:text-[#777777]"
            {...form.register("password")}
          />
          {message ? (
            <p className="rounded-2xl bg-primary/10 px-4 py-3 text-sm font-semibold text-primary">{message}</p>
          ) : null}
          <Button type="submit" className="h-12 rounded-2xl font-black">
            Hesap Olu&#351;tur
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
