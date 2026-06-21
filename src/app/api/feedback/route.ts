import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { z } from "zod";
import { sanitizeUserText } from "@/lib/security";

const schema = z.object({
  type: z.string().max(60).default("feedback"),
  title: z.string().max(140).optional(),
  message: z.string().min(3).max(4000),
  page: z.string().max(600).optional(),
  email: z.string().email().optional().or(z.literal(""))
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ error: "Mesaj eksik veya hatali." }, { status: 400 });
  }

  const payload = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    type: sanitizeUserText(parsed.data.type),
    title: sanitizeUserText(parsed.data.title || "CineScope geri bildirim"),
    message: sanitizeUserText(parsed.data.message),
    page: sanitizeUserText(parsed.data.page || ""),
    email: sanitizeUserText(parsed.data.email || "")
  };

  const filePath = path.join(process.cwd(), ".local-feedback.json");
  let existing: unknown[] = [];
  try {
    existing = JSON.parse(await fs.readFile(filePath, "utf8")) as unknown[];
  } catch {
    existing = [];
  }
  existing.unshift(payload);
  await fs.writeFile(filePath, JSON.stringify(existing.slice(0, 250), null, 2));

  const subject = encodeURIComponent(payload.title);
  const body = encodeURIComponent(`${payload.message}\n\nSayfa: ${payload.page}\nE-posta: ${payload.email || "-"}`);
  return NextResponse.json({
    ok: true,
    mailto: `mailto:can900123r@gmail.com?subject=${subject}&body=${body}`
  });
}
