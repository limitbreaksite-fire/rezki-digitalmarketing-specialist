// Data 6 kartu "Core Stack" + halaman detail /stack/[slug].
// - Teks (tagline, pill, galeri, editorial) dua bahasa: lib/skillsCopy.js
// - images: isi path gambar galeri per urutan (mis. "/stack/meta-ads-1.jpg" di folder public/, atau URL dari Media Library admin).
//   Kosong = tampil placeholder bergaya. Rasio ideal 3:4 (portrait), mis. 1200×1600 px.
// (File ini sengaja di lib/, bukan data/, karena folder data/ di-gitignore dan dipakai untuk database admin.)
import { COPY } from "./skillsCopy.js";

const E = ["", "", "", "", "", ""];
export const SKILLS_BASE = [
  { slug: "seo", title: "SEO", accent: ["#f59e0b", "#ea580c"], art: "drama", cardImg: "/samples/story-1-graphic.svg", images: [...E] },
  { slug: "google-ads", title: "Google Ads", accent: ["#8b5cf6", "#6366f1"], art: "neon", cardImg: "/samples/story-2-motion.svg", images: [...E] },
  { slug: "social-media-specialist", title: "Social Media Specialist", accent: ["#3b82f6", "#fdba74"], art: "motion", cardImg: "/samples/story-3-digital.svg", images: [...E] },
  { slug: "meta-ads", title: "Meta Ads", accent: ["#fbbf24", "#dc2626"], art: "fun", cardImg: "/samples/story-4-marketing.svg", images: [...E] },
  { slug: "youtube-content-strategist", title: "YouTube Content Strategist", accent: ["#d946ef", "#6d28d9"], art: "neon", cardImg: "/samples/story-5-video.svg", images: [...E] },
  { slug: "google-analytics", title: "Google Analytics", accent: ["#14b8a6", "#86efac"], art: "travel", cardImg: "/samples/story-6-story.svg", images: [...E] },
];

const merge = (b, loc) => {
  const c = (COPY[loc] || COPY.en)[b.slug];
  return {
    ...b, tagline: c.tagline, discipline: c.discipline, pills: c.pills, editorial: c.editorial,
    gallery: c.gallery.map(([title, caption, tag], i) => ({ src: b.images[i] || "", title, caption, tag })),
  };
};
export const getSkills = (locale = "en") => SKILLS_BASE.map((b, i) => ({ ...merge(b, locale), n: i + 1 }));
export const SKILLS = getSkills("en"); // dipakai untuk daftar slug (sitemap, generateStaticParams)

export const getSkill = (slug, locale = "en") => getSkills(locale).find((s) => s.slug === slug) || null;
export function neighbors(slug, locale = "en") {
  const all = getSkills(locale);
  const i = all.findIndex((s) => s.slug === slug);
  return { index: i, prev: all[(i - 1 + all.length) % all.length], next: all[(i + 1) % all.length], total: all.length };
}
export const pad = (n) => String(n).padStart(2, "0");
