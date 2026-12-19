// Pembersihan & penggabungan data halaman Work Experience (dipakai API admin dan halaman publik).
import { EXPERIENCE as XP_EN } from "./content.js";
import { EXPERIENCE as XP_ID } from "./content.id.js";

const s = (v, n) => String(v ?? "").trim().slice(0, n);
const url = (v) => { const x = s(v, 500); return /^(\/|https?:\/\/)/.test(x) ? x : ""; };
const list = (v, max, n) => (Array.isArray(v) ? v : []).map((x) => s(x, n)).filter(Boolean).slice(0, max);

export function cleanExperience(b = {}) {
  const items = (Array.isArray(b.items) ? b.items : []).slice(0, 12).map((it, i) => ({
    id: s(it?.id, 24) || `x${Date.now().toString(36)}${i}`,
    company: s(it?.company, 80), org: s(it?.org, 80), role: s(it?.role, 80), period: s(it?.period, 60),
    years: Math.max(0, Math.min(40, Number(it?.years) || 0)), location: s(it?.location, 60), current: !!it?.current,
    image: url(it?.image), summary: s(it?.summary, 400), highlights: list(it?.highlights, 8, 180), tags: list(it?.tags, 8, 30),
    metrics: (Array.isArray(it?.metrics) ? it.metrics : []).slice(0, 4).map((m) => ({ value: s(m?.value, 16), label: s(m?.label, 32) })).filter((m) => m.value && m.label),
  })).filter((it) => it.company || it.role);
  const gallery = (Array.isArray(b.gallery) ? b.gallery : []).slice(0, 24).map((g) => ({ image: url(g?.image), title: s(g?.title, 70), caption: s(g?.caption, 180) })).filter((g) => g.image);
  const v = b.video || {};
  return {
    intro: s(b.intro, 400), items, gallery,
    video: { src: url(v.src), poster: url(v.poster), title: s(v.title, 80), caption: s(v.caption, 220) },
    galleryTitle: s(b.galleryTitle, 60), videoTitle: s(b.videoTitle, 60),
  };
}

export function resolveExperience(stored, locale = "en") {
  const d = locale === "id" ? XP_ID : XP_EN;
  const x = stored && typeof stored === "object" ? stored : {};
  return {
    kicker: d.kicker, title: d.title, rotate: d.rotate,
    intro: x.intro || d.intro,
    items: x.items?.length ? x.items : d.items,
    gallery: Array.isArray(x.gallery) ? x.gallery : [],
    video: { src: "", poster: "", title: "", caption: "", ...(x.video || {}) },
    galleryTitle: x.galleryTitle || (locale === "id" ? "Karya pilihan" : "Selected work"),
    videoTitle: x.videoTitle || (locale === "id" ? "Video perkenalan" : "Showreel"),
  };
}
