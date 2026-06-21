import sanitizeHtml from "sanitize-html";
import { z } from "zod";

const buckets = new Map<string, { count: number; resetAt: number }>();

export function sanitizeUserText(input: string) {
  return sanitizeHtml(input, {
    allowedTags: [],
    allowedAttributes: {}
  }).trim();
}

export function rateLimit(key: string) {
  const windowSeconds = Number(process.env.RATE_LIMIT_WINDOW_SECONDS || 60);
  const max = Number(process.env.RATE_LIMIT_MAX_REQUESTS || 60);
  const now = Date.now();
  const current = buckets.get(key);

  if (!current || current.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return { ok: true, remaining: max - 1 };
  }

  if (current.count >= max) {
    return { ok: false, remaining: 0 };
  }

  current.count += 1;
  return { ok: true, remaining: max - current.count };
}

export const registerSchema = z.object({
  name: z.string().min(2, "Ad en az 2 karakter olmalı").max(80),
  email: z.string().email("Geçerli bir email yazın"),
  password: z.string().min(8, "Şifre en az 8 karakter olmalı")
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const contentSchema = z.object({
  title: z.string().min(2).max(160),
  shortDescription: z.string().min(20).max(280),
  longDescription: z.string().min(60),
  releaseYear: z.coerce.number().int().min(1888).max(2100)
});
