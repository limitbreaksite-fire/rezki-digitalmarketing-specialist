import { replaceDemoLeads } from "@/lib/db";
import { AUDIENCES, completeness } from "@/lib/leadSchema";
import { bad, json, readBody } from "@/lib/api-helpers";

// Data contoh agar tampilan dashboard bisa dilihat sebelum ada lead asli. Semua ditandai demo:true.
const NAMES = ["Andi", "Sari", "Budi", "Maya", "Rizky", "Dewi", "Fajar", "Nadia", "Hendra", "Lia"];
const COMPANIES = ["PT Nusantara Digital", "Kopi Senja", "Toko Rahma", "Astra Prima", "Bakery Lima", "Maju Jaya", "Studio Kata", "Dapur Ibu"];
const pick = (a, i) => a[i % a.length];

function makeDemo(n = 46) {
  const now = Date.now(), out = [];
  const aud = ["umkm", "umkm", "corporate", "recruiter", "corporate", "umkm"];
  const src = ["instagram", "google", "linkedin", "", "tiktok", "whatsapp", "google"];
  const dev = ["mobile", "mobile", "desktop", "mobile", "desktop", "tablet"];
  const pages = ["/", "/work", "/about", "/articles", "/"];
  const stat = ["new", "new", "contacted", "meeting", "won", "lost", "new"];
  for (let i = 0; i < n; i++) {
    const audience = pick(aud, i * 7 + 1);
    const def = AUDIENCES[audience];
    const data = {};
    def.fields.forEach((f, j) => {
      if (f.key === "name") data.name = `${pick(NAMES, i + j)} ${pick(NAMES, i * 3)}`;
      else if (f.key === "email") data.email = `kontak${i}@contoh.id`;
      else if (f.key === "whatsapp") data.whatsapp = `62812${String(3000000 + i * 7919).slice(0, 7)}`;
      else if (f.key === "company" || f.key === "businessName") data[f.key] = pick(COMPANIES, i + 2);
      else if (f.type === "select") data[f.key] = f.options[(i + j) % f.options.length];
      else if (f.type === "multi") data[f.key] = f.options.slice(0, 1 + ((i + j) % 3));
      else if (j % 3 !== 0 || f.required) data[f.key] = i % 4 === 0 && !f.required ? "" : "Contoh isian untuk tampilan dashboard.";
    });
    const age = Math.floor((i * 29 / n) * (1 + (i % 3) * 0.02)) + (i % 2);
    out.push({
      id: `demo-${i}`, demo: true, createdAt: new Date(now - age * 86400000 - (i % 9) * 3600000).toISOString(),
      status: pick(stat, i * 5 + 2), notes: "", audience, data, completeness: completeness(audience, data),
      page: pick(pages, i + 3), referrer: "", utm: pick(src, i + 1) ? { source: pick(src, i + 1), campaign: i % 5 === 0 ? "promo-desember" : undefined } : {}, device: pick(dev, i + 4),
    });
  }
  return out;
}

export async function POST(request) {
  const b = await readBody(request);
  if (b?.action === "seed") { await replaceDemoLeads(makeDemo()); return json({ ok: true }); }
  if (b?.action === "clear") { await replaceDemoLeads([]); return json({ ok: true }); }
  return bad("Aksi tidak dikenal.");
}
