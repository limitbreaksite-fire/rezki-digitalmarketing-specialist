// Bilingual EN / ID — server side. Bahasa disimpan di cookie "lang"; tanpa cookie, ikuti Accept-Language browser.
import { cookies, headers } from "next/headers";

export const LOCALES = ["en", "id"];
export const DEFAULT_LOCALE = "en";

export async function getLocale() {
  try {
    const c = (await cookies()).get("lang")?.value;
    if (LOCALES.includes(c)) return c;
    const al = ((await headers()).get("accept-language") || "").toLowerCase();
    const first = al.split(",")[0]?.trim() || "";
    if (first.startsWith("id") || first.startsWith("ms")) return "id";
  } catch {}
  return DEFAULT_LOCALE;
}
