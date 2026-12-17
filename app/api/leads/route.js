import crypto from "node:crypto";
import { addLead } from "@/lib/db";
import { validateLead, completeness } from "@/lib/leadSchema";
import { bad, json, readBody, str } from "@/lib/api-helpers";

// Pembatas sederhana per-IP (di memori): maks 5 kiriman / jam.
const hits = new Map();
function limited(key) {
  const now = Date.now(), arr = (hits.get(key) || []).filter((t) => now - t < 3600_000);
  arr.push(now); hits.set(key, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > 5;
}

const deviceOf = (ua = "") => (/ipad|tablet/i.test(ua) ? "tablet" : /mobi|android|iphone/i.test(ua) ? "mobile" : "desktop");

export async function POST(request) {
  const b = await readBody(request);
  if (!b || typeof b !== "object") return bad("Data tidak valid.");
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "";
  const ua = request.headers.get("user-agent") || "";
  const ipHash = crypto.createHash("sha256").update(`${ip}|${process.env.AUTH_SECRET || "s"}`).digest("hex").slice(0, 16);

  // bot: kolom jebakan terisi atau form dikirim terlalu cepat → pura-pura sukses, tidak disimpan
  const meta = b.meta || {};
  if (str(meta.hp, 50) || (Number(meta.t) || 0) < 2500) return json({ ok: true });
  if (limited(ipHash)) return bad("Terlalu banyak kiriman. Coba lagi nanti.", 429);
  if (!b.consent) return bad("Centang persetujuan dulu ya.");

  const v = validateLead(b.audience, b.data);
  if (!v.ok) return json({ error: "Periksa kembali isian kamu.", errors: v.errors }, { status: 400 });

  const utm = {};
  for (const k of ["source", "medium", "campaign"]) { const x = str(meta[`utm_${k}`], 80).trim(); if (x) utm[k] = x; }
  const lead = await addLead({
    audience: b.audience, data: v.clean, completeness: completeness(b.audience, v.clean),
    page: str(meta.page, 200).startsWith("/") ? str(meta.page, 200) : "/", referrer: str(meta.referrer, 300), utm,
    device: deviceOf(ua), lang: str(meta.lang, 10), ipHash,
  });
  return json({ ok: true, id: lead.id });
}
