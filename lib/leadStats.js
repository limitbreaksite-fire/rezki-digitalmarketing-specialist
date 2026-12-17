// Agregasi data lead untuk dashboard "Lead Analytics" (fungsi murni, mudah dites).
import { AUDIENCE_KEYS, STATUSES } from "./leadSchema.js";

const DAY = 86400000;
const dayKey = (d) => new Date(d).toISOString().slice(0, 10);
const countBy = (rows, fn) => {
  const m = new Map();
  for (const r of rows) { const k = fn(r) || "Tidak diketahui"; m.set(k, (m.get(k) || 0) + 1); }
  return [...m.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
};

export function filterLeads(leads, { days = 30, audience = "all", now = Date.now() } = {}) {
  const from = days > 0 ? now - days * DAY : 0;
  return leads.filter((l) => new Date(l.createdAt).getTime() >= from && (audience === "all" || l.audience === audience));
}

export function buildStats(all, { days = 30, audience = "all", now = Date.now() } = {}) {
  const rows = filterLeads(all, { days, audience, now });
  const prev = days > 0 ? filterLeads(all, { days: days * 2, audience, now }).length - rows.length : 0;
  const total = rows.length;

  // seri harian (isi hari kosong dengan 0)
  const span = days > 0 ? days : 30;
  const series = [];
  const byDay = new Map();
  for (const l of rows) { const k = dayKey(l.createdAt); byDay.set(k, (byDay.get(k) || 0) + 1); }
  for (let i = span - 1; i >= 0; i--) { const k = dayKey(now - i * DAY); series.push({ date: k, value: byDay.get(k) || 0 }); }

  const avgCompleteness = total ? Math.round(rows.reduce((s, l) => s + (l.completeness || 0), 0) / total) : 0;
  const statusCount = Object.fromEntries(STATUSES.map((s) => [s.key, rows.filter((l) => l.status === s.key).length]));
  const host = (r) => { try { return new URL(r).hostname.replace(/^www\./, ""); } catch { return ""; } };

  return {
    days, audience, total,
    delta: days > 0 && prev > 0 ? Math.round(((total - prev) / prev) * 100) : null,
    kpi: {
      total,
      whatsapp: rows.filter((l) => l.data?.whatsapp).length,
      complete: rows.filter((l) => (l.completeness || 0) >= 75).length,
      inProgress: statusCount.contacted + statusCount.meeting,
      won: statusCount.won,
    },
    series, avgCompleteness, statusCount,
    byAudience: AUDIENCE_KEYS.map((k) => ({ key: k, value: rows.filter((l) => l.audience === k).length })),
    bySource: countBy(rows, (l) => l.utm?.source || host(l.referrer) || "Langsung"),
    byDevice: countBy(rows, (l) => ({ mobile: "Mobile", desktop: "Desktop", tablet: "Tablet" }[l.device] || "Lainnya")),
    byPage: countBy(rows, (l) => l.page || "/").slice(0, 6),
    byCampaign: countBy(rows.filter((l) => l.utm?.campaign), (l) => l.utm.campaign).slice(0, 5),
  };
}
