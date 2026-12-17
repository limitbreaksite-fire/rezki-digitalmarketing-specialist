import { listLeads } from "@/lib/db";
import { AUDIENCES, STATUSES } from "@/lib/leadSchema";

const q = (v) => `"${String(Array.isArray(v) ? v.join("; ") : v ?? "").replace(/"/g, '""')}"`;

export async function GET() {
  const rows = await listLeads();
  const st = Object.fromEntries(STATUSES.map((s) => [s.key, s.label]));
  // kolom detail = gabungan semua field audiens
  const keys = [...new Set(Object.values(AUDIENCES).flatMap((a) => a.fields.map((f) => f.key)))];
  const head = ["Tanggal", "Audiens", "Status", "Kelengkapan %", "Halaman", "Sumber", "Perangkat", "Catatan", ...keys];
  const lines = [head.map(q).join(",")];
  for (const l of rows) {
    lines.push([l.createdAt, AUDIENCES[l.audience]?.label || l.audience, st[l.status] || l.status, l.completeness, l.page, l.utm?.source || l.referrer || "", l.device, l.notes, ...keys.map((k) => l.data?.[k] ?? "")].map(q).join(","));
  }
  return new Response("\uFEFF" + lines.join("\r\n"), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="leads-${new Date().toISOString().slice(0, 10)}.csv"` } });
}
