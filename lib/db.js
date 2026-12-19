// Penyimpanan berbasis file JSON (tanpa database eksternal). Cocok untuk VPS / Docker dengan volume persisten.
// Untuk Vercel/serverless, ganti isi file ini dengan adapter database (Postgres/Supabase/Turso) — antarmuka fungsinya tetap sama.
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { slugify } from "./seo/text.js";

export const DATA_DIR = path.resolve(process.env.DATA_DIR || "./data");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

const locks = new Map();
function withLock(name, fn) {
  const prev = locks.get(name) || Promise.resolve();
  const next = prev.then(fn, fn);
  locks.set(name, next.catch(() => {}));
  return next;
}

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
}

async function readJson(name, fallback) {
  await ensureDir();
  const file = path.join(DATA_DIR, `${name}.json`);
  try {
    return JSON.parse(await fs.readFile(file, "utf8"));
  } catch (e) {
    if (e.code === "ENOENT") {
      const seed = typeof fallback === "function" ? fallback() : fallback;
      await writeJson(name, seed);
      return seed;
    }
    throw e;
  }
}

async function writeJson(name, data) {
  await ensureDir();
  const file = path.join(DATA_DIR, `${name}.json`);
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tmp, file);
}

const uid = () => crypto.randomUUID();
const now = () => new Date().toISOString();

/* ------------------------------ Settings ------------------------------ */
export const DEFAULT_SETTINGS = {
  siteName: "Rezz",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://rezz.studio",
  tagline: "Performance Marketing · SEO · Digital Marketing",
  metaTitleTemplate: "%title% | Rezz",
  defaultMetaDescription:
    "Rezz is a digital marketing specialist based in Indonesia — performance marketing, SEO, and social media that turn data into growth. Open to opportunities.",
  authorName: "Rezz",
  authorUrl: "",
  location: "Indonesia",
  email: "hello@rezz.studio",
  whatsapp: "6288271839200", // nomor WhatsApp (format 62812…) untuk tombol lanjut di form lead
  social: { linkedin: "", instagram: "", youtube: "", tiktok: "", threads: "" },
  images: { heroPortrait: "", aboutHero: "", ogImage: "" },
  defaultOgImage: "/og-default.png",
  language: "id",
  // Kartu "My Story" (halaman About): gaya sudut + media per kartu. Kosong = pakai bawaan dari lib/content.js
  story: { corner: "rounded", steps: [] },
  // Kartu profil "The People Behind the Work" (halaman About)
  people: { corner: "rounded", items: [] },
  experience: null, // halaman Work Experience (Admin → Experience); null = isi bawaan lib/content.js
  heroHeadlines: [], // override headline hero per slide; kosong = bawaan lib/content.js
};

export async function getSettings() {
  const s = await readJson("settings", DEFAULT_SETTINGS);
  return { ...DEFAULT_SETTINGS, ...s, social: { ...DEFAULT_SETTINGS.social, ...(s.social || {}) }, images: { ...DEFAULT_SETTINGS.images, ...(s.images || {}) }, story: { ...DEFAULT_SETTINGS.story, ...(s.story || {}) }, people: { ...DEFAULT_SETTINGS.people, ...(s.people || {}) } };
}
export async function saveSettings(patch) {
  return withLock("settings", async () => {
    const cur = await getSettings();
    const next = { ...cur, ...patch, social: { ...cur.social, ...(patch.social || {}) }, images: { ...cur.images, ...(patch.images || {}) }, story: patch.story ? { ...cur.story, ...patch.story } : cur.story, people: patch.people ? { ...cur.people, ...patch.people } : cur.people };
    await writeJson("settings", next);
    return next;
  });
}

/* ------------------------------ Articles ------------------------------ */
const seedArticles = () => [
  {
    id: uid(),
    title: "Cara Membaca Search Intent Sebelum Menulis Konten SEO",
    slug: "cara-membaca-search-intent-sebelum-menulis-konten-seo",
    excerpt: "Konten yang menang di Google bukan yang paling panjang, tapi yang paling pas dengan maksud pencarinya. Begini cara membacanya.",
    content:
      "<p>Search intent adalah alasan di balik sebuah pencarian. Kalau konten lo nggak cocok dengan intent-nya, mau seberapa bagus pun artikelnya, Google nggak akan menaruhnya di halaman pertama. Di artikel ini gue bahas cara membaca search intent sebelum mulai menulis.</p>" +
      "<h2>Empat jenis search intent</h2><p>Hampir semua pencarian jatuh ke salah satu dari empat jenis: informasional, navigasional, komersial, dan transaksional.</p>" +
      "<h2>Langkah membaca intent dari halaman hasil pencarian</h2><ol><li>Ketik keyword utama di Google dan lihat 10 hasil teratas.</li><li>Catat format yang dominan: artikel panduan, daftar, halaman produk, atau video.</li><li>Perhatikan fitur SERP seperti People Also Ask dan featured snippet.</li><li>Tentukan format dan sudut pandang yang paling cocok untuk halaman lo.</li></ol>" +
      "<h3>Ringkasan jenis intent</h3><table><thead><tr><th>Intent</th><th>Contoh keyword</th><th>Format yang cocok</th></tr></thead><tbody><tr><td>Informasional</td><td>cara riset keyword</td><td>Panduan</td></tr><tr><td>Komersial</td><td>jasa SEO terbaik</td><td>Perbandingan</td></tr><tr><td>Transaksional</td><td>beli domain murah</td><td>Halaman produk</td></tr></tbody></table>" +
      "<h2>Pertanyaan umum</h2><h3>Apakah satu halaman bisa melayani dua intent?</h3><p>Bisa, selama intent utamanya jelas. Tapi halaman yang mencoba memenuhi semua intent biasanya kalah dari halaman yang fokus.</p>",
    status: "published",
    category: "SEO",
    tags: ["seo", "search intent", "keyword research"],
    featuredImage: "",
    featuredAlt: "Ilustrasi analisis search intent",
    author: "Rezz",
    seo: {
      focusKeyphrase: "search intent",
      secondaryKeyphrases: ["konten seo", "riset keyword"],
      metaTitle: "Cara Membaca Search Intent Sebelum Menulis Konten SEO",
      metaDescription:
        "Pelajari cara membaca search intent dari halaman hasil pencarian Google dan menyesuaikan format konten supaya lebih mudah naik peringkat.",
      canonical: "",
      noindex: false,
      nofollow: false,
      ogTitle: "",
      ogDescription: "",
      ogImage: "",
      schemaType: "BlogPosting",
    },
    views: 0,
    createdAt: now(),
    updatedAt: now(),
    publishedAt: now(),
  },
  {
    id: uid(),
    title: "ROAS vs CPA: Metrik Mana yang Harus Dikejar?",
    slug: "roas-vs-cpa-metrik-mana-yang-harus-dikejar",
    excerpt: "Dua metrik yang sering dibandingkan di performance marketing.",
    content: "<p>Draft: perbedaan ROAS dan CPA, kapan memakai masing-masing, dan bagaimana menentukan target yang realistis.</p><h2>Mulai dari tujuan bisnis</h2><p>Tulis isi artikel di sini.</p>",
    status: "draft",
    category: "Performance Marketing",
    tags: ["roas", "cpa", "performance marketing"],
    featuredImage: "",
    featuredAlt: "",
    author: "Rezz",
    seo: { focusKeyphrase: "", secondaryKeyphrases: [], metaTitle: "", metaDescription: "", canonical: "", noindex: false, nofollow: false, ogTitle: "", ogDescription: "", ogImage: "", schemaType: "BlogPosting" },
    views: 0,
    createdAt: now(),
    updatedAt: now(),
    publishedAt: null,
  },
];

export async function listArticles({ status } = {}) {
  const all = await readJson("articles", seedArticles);
  const list = status ? all.filter((a) => a.status === status) : all;
  return list.sort((a, b) => new Date(b.publishedAt || b.updatedAt) - new Date(a.publishedAt || a.updatedAt));
}
export async function getArticle(id) {
  return (await listArticles()).find((a) => a.id === id) || null;
}
export async function getArticleBySlug(slug, { onlyPublished = true } = {}) {
  const a = (await listArticles()).find((x) => x.slug === slug);
  if (!a) return null;
  if (onlyPublished && a.status !== "published") return null;
  return a;
}

async function uniqueSlug(all, base, selfId) {
  let slug = slugify(base) || "artikel";
  let i = 2;
  while (all.some((a) => a.slug === slug && a.id !== selfId)) slug = `${slugify(base)}-${i++}`;
  return slug;
}

export async function saveArticle(input) {
  return withLock("articles", async () => {
    const all = await readJson("articles", seedArticles);
    const existing = input.id ? all.find((a) => a.id === input.id) : null;
    const base = existing || {
      id: uid(), views: 0, createdAt: now(), publishedAt: null,
      seo: {}, tags: [], status: "draft",
    };
    const merged = { ...base, ...input, seo: { ...(base.seo || {}), ...(input.seo || {}) } };
    merged.slug = await uniqueSlug(all, input.slug || merged.slug || merged.title, merged.id);
    merged.updatedAt = now();
    if (merged.status === "published" && !merged.publishedAt) merged.publishedAt = now();
    if (merged.status !== "published" && input.status === "draft") merged.publishedAt = base.publishedAt; // tetap simpan tanggal publish pertama
    const idx = all.findIndex((a) => a.id === merged.id);
    if (idx >= 0) all[idx] = merged; else all.push(merged);
    await writeJson("articles", all);
    return merged;
  });
}
export async function deleteArticle(id) {
  return withLock("articles", async () => {
    const all = await readJson("articles", seedArticles);
    await writeJson("articles", all.filter((a) => a.id !== id));
  });
}
export async function bumpArticleViews(slug) {
  return withLock("articles", async () => {
    const all = await readJson("articles", seedArticles);
    const a = all.find((x) => x.slug === slug);
    if (a) { a.views = (a.views || 0) + 1; await writeJson("articles", all); }
  });
}

/* ------------------------------ Projects ------------------------------ */
const seedProjects = () => {
  const mk = (i, title, category, subtitle, art) => ({
    id: uid(), title, slug: slugify(title), category, subtitle, art,
    videoUrl: "", thumbnail: "", description: "", tags: [category.toLowerCase()],
    status: "published", order: i, featuredOnHome: true, createdAt: now(), updatedAt: now(),
  });
  return [
    mk(1, "Entertainment", "Entertainment", "High Energy", "neon"),
    mk(2, "Sport / Action", "Sport / Action", "Motion / Adrenaline", "motion"),
    mk(3, "Cinematic", "Cinematic", "Atmosphere", "temple"),
    mk(4, "Dramatic", "Dramatic", "Story / Emotion", "drama"),
    mk(5, "Fun / Lifestyle", "Fun / Lifestyle", "Social / Lifestyle", "fun"),
    mk(6, "Travel", "Travel", "Experience", "travel"),
    { ...mk(7, "Intro Video — For Your Brand", "Showreel / Intro", "A short intro for brands and teams", "persona"), featuredOnHome: false, isPersona: true },
  ];
};
export async function listProjects({ status } = {}) {
  const all = await readJson("projects", seedProjects);
  const list = status ? all.filter((p) => p.status === status) : all;
  return list.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}
export async function getProject(id) { return (await listProjects()).find((p) => p.id === id) || null; }
export async function saveProject(input) {
  return withLock("projects", async () => {
    const all = await readJson("projects", seedProjects);
    const existing = input.id ? all.find((p) => p.id === input.id) : null;
    const base = existing || { id: uid(), createdAt: now(), order: all.length + 1, status: "draft", tags: [], art: "neon" };
    const merged = { ...base, ...input, updatedAt: now() };
    merged.slug = slugify(input.slug || merged.slug || merged.title) || merged.id;
    const idx = all.findIndex((p) => p.id === merged.id);
    if (idx >= 0) all[idx] = merged; else all.push(merged);
    await writeJson("projects", all);
    return merged;
  });
}
export async function deleteProject(id) {
  return withLock("projects", async () => {
    const all = await readJson("projects", seedProjects);
    await writeJson("projects", all.filter((p) => p.id !== id));
  });
}

/* -------------------------------- Media -------------------------------- */
export async function listMedia() {
  return (await readJson("media", [])).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
export async function addMedia(item) {
  return withLock("media", async () => {
    const all = await readJson("media", []);
    const rec = { id: uid(), alt: "", createdAt: now(), ...item };
    all.push(rec);
    await writeJson("media", all);
    return rec;
  });
}
export async function updateMedia(id, patch) {
  return withLock("media", async () => {
    const all = await readJson("media", []);
    const m = all.find((x) => x.id === id);
    if (!m) return null;
    Object.assign(m, patch);
    await writeJson("media", all);
    return m;
  });
}
export async function deleteMedia(id) {
  return withLock("media", async () => {
    const all = await readJson("media", []);
    const m = all.find((x) => x.id === id);
    if (m?.file) { try { await fs.unlink(path.join(UPLOAD_DIR, m.file)); } catch {} }
    await writeJson("media", all.filter((x) => x.id !== id));
  });
}

/* ------------------------------ Analytics ------------------------------ */
export async function trackView(pathname, visitorHash) {
  return withLock("analytics", async () => {
    const a = await readJson("analytics", { days: {} });
    const day = new Date().toISOString().slice(0, 10);
    const d = (a.days[day] ||= { views: 0, visitors: [], paths: {} });
    d.views += 1;
    d.paths[pathname] = (d.paths[pathname] || 0) + 1;
    if (visitorHash && !d.visitors.includes(visitorHash) && d.visitors.length < 20000) d.visitors.push(visitorHash);
    // simpan 120 hari terakhir saja
    const keys = Object.keys(a.days).sort();
    while (keys.length > 120) delete a.days[keys.shift()];
    await writeJson("analytics", a);
  });
}
export async function getAnalytics(days = 30) {
  const a = await readJson("analytics", { days: {} });
  const out = [];
  for (let i = days - 1; i >= 0; i--) {
    const dt = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    const d = a.days[dt];
    out.push({ date: dt, views: d?.views || 0, visitors: d?.visitors?.length || 0 });
  }
  const prevOut = [];
  for (let i = days * 2 - 1; i >= days; i--) {
    const dt = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    const d = a.days[dt];
    prevOut.push({ views: d?.views || 0, visitors: d?.visitors?.length || 0 });
  }
  return { series: out, prev: prevOut };
}

/* ---------------- Leads (form bubble: recruiter / corporate / UMKM) ---------------- */
export async function listLeads() {
  const rows = await readJson("leads", []);
  return rows.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}
export async function addLead(input) {
  return withLock("leads", async () => {
    const rows = await readJson("leads", []);
    const lead = { id: uid(), createdAt: new Date().toISOString(), status: "new", notes: "", ...input };
    rows.push(lead);
    await writeJson("leads", rows.slice(-20000));
    return lead;
  });
}
export async function updateLead(id, patch) {
  return withLock("leads", async () => {
    const rows = await readJson("leads", []);
    const i = rows.findIndex((r) => r.id === id);
    if (i < 0) return null;
    rows[i] = { ...rows[i], ...patch, updatedAt: new Date().toISOString() };
    await writeJson("leads", rows);
    return rows[i];
  });
}
export async function deleteLead(id) {
  return withLock("leads", async () => {
    const rows = await readJson("leads", []);
    const next = rows.filter((r) => r.id !== id);
    await writeJson("leads", next);
    return next.length !== rows.length;
  });
}
export async function replaceDemoLeads(demo) {
  return withLock("leads", async () => {
    const rows = (await readJson("leads", [])).filter((r) => !r.demo);
    await writeJson("leads", [...rows, ...demo]);
  });
}
