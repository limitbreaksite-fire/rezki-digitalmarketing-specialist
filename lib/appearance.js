// Pengaturan tampilan yang bisa diubah dari Admin → Tampilan:
//  - headline "Mindset" di beranda (dua bahasa, dengan *highlight* dan {word} berganti)
//  - background halaman About Me (gambar/video, opacity, blur, interval)
const s = (v, n) => String(v ?? "").trim().slice(0, n);

export const MINDSET_DEFAULT = {
  en: { lines: ["I DON’T JUST RUN *CAMPAIGNS*.", "I THINK ABOUT WHY THEY {word}."], words: ["CONVERT", "SCALE", "WORK", "WIN", "SELL"] },
  id: { lines: ["SAYA TIDAK SEKADAR *MENJALANKAN* KAMPANYE.", "SAYA MEMIKIRKAN KENAPA KAMPANYE ITU {word}."], words: ["MENGONVERSI", "MENGHASILKAN", "BERTUMBUH", "BERDAMPAK"] },
};

const cleanLine = (v) => s(v, 100).toUpperCase().replace(/\{WORD\}/g, "{word}");
const cleanLocale = (b, d) => {
  const lines = (Array.isArray(b?.lines) ? b.lines : []).map(cleanLine).filter(Boolean).slice(0, 3);
  const words = (Array.isArray(b?.words) ? b.words : []).map((w) => s(w, 24).toUpperCase()).filter(Boolean).slice(0, 12);
  return { lines: lines.length ? lines : d.lines, words: words.length ? words : d.words };
};
export function cleanMindset(b = {}) {
  return { en: cleanLocale(b.en, MINDSET_DEFAULT.en), id: cleanLocale(b.id, MINDSET_DEFAULT.id) };
}
export function resolveMindset(stored, locale = "en") {
  const d = MINDSET_DEFAULT[locale] || MINDSET_DEFAULT.en;
  const x = stored?.[locale];
  if (!x || !Array.isArray(x.lines) || !x.lines.length) return d;
  return { lines: x.lines, words: x.words?.length ? x.words : d.words };
}

export const ABOUT_BG_DEFAULT = { items: [], opacity: 30, blur: 0, interval: 8 };
const isVideo = (u) => /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(u);
const okUrl = (v) => { const x = s(v, 500); return /^(\/|https?:\/\/)/.test(x) ? x : ""; };
const clamp = (v, a, b, d) => { const n = Number(v); return Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : d; };
export function cleanAboutBg(b = {}) {
  const items = (Array.isArray(b.items) ? b.items : []).slice(0, 8).map((it) => {
    const src = okUrl(it?.src);
    return { src, type: it?.type === "video" || isVideo(src) ? "video" : "image" };
  }).filter((it) => it.src);
  return { items, opacity: clamp(b.opacity, 0, 100, 30), blur: clamp(b.blur, 0, 40, 0), interval: clamp(b.interval, 3, 60, 8) };
}
export const resolveAboutBg = (stored) => ({ ...ABOUT_BG_DEFAULT, ...(stored && typeof stored === "object" ? cleanAboutBg(stored) : {}) });
