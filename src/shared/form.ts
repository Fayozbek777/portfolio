// src/lib/form.ts
import { z } from "zod";
import { stripUzPrefix } from "./phone";

export const nameSchema = z
  .string()
  .trim()
  .min(2, "Минимум 2 символа")
  .max(100, "Слишком длинное имя");

export const optionalEmailSchema = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ?? "").trim())
  .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
    message: "Неверный email",
  })
  .transform((v) => v.toLowerCase());

export const optionalPhoneSchema = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ?? "").trim())
  .refine((v) => v === "" || /^\d{9}$/.test(stripUzPrefix(v)), {
    message: "Введите 9 цифр номера",
  })
  .transform((v) => (v === "" ? "" : `+998${stripUzPrefix(v)}`));

// ✅ Telegram ник: @user, user, @user_213 — нормализуем к @user_213
export const optionalTelegramSchema = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ?? "").trim())
  .refine((v) => v === "" || /^@?[a-zA-Z0-9_]{4,32}$/.test(v), {
    message: "Неверный Telegram (4–32 символа, буквы/цифры/_)",
  })
  .transform((v) => {
    if (!v) return "";
    return v.startsWith("@") ? v : `@${v}`;
  });

export const messageSchema = z
  .string()
  .trim()
  .min(10, "Минимум 10 символов")
  .max(3000, "Максимум 3000 символов");

export const contactSchema = z.object({
  name: nameSchema,
  email: optionalEmailSchema,
  phone: optionalPhoneSchema,
  telegram: optionalTelegramSchema,
  message: messageSchema,
  website: z.string().optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactOutput = z.output<typeof contactSchema>;

export function parseErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "_");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
