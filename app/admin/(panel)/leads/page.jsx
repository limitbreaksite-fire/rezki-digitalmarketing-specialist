"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import AIcon from "@/components/admin/AIcon";
import { Spinner, useToast } from "@/components/admin/ui";
import { api } from "@/lib/api";
import { AUDIENCES, AUDIENCE_KEYS, STATUSES } from "@/lib/leadSchema";

const fmt = (n) => new Intl.NumberFormat("id-ID").format(n || 0);

function Kpi({ icon, value, label, hint, hot, i }) {
  return (
    <motion.div className={`ld-kpi${hot ? " hot" : ""}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
      <span className="ld-kpi-ic"><AIcon name={icon} size={18} /></span>
      <b>{fmt(value)}</b><span>{label}</span>{hint && <small>{hint}</small>}
    </motion.div>
  );
}

function LineChart({ series }) {
  const [hover, setHover] = useState(null);
  const W = 720, H = 230, P = { l: 30, r: 10, t: 16, b: 26 };
  const max = Math.max(4, ...series.map((s) => s.value));
  const top = Math.ceil(max / 4) * 4;
  const x = (i) => P.l + (i / Math.max(1, series.length - 1)) * (W - P.l - P.r);
  const y = (v) => P.t + (1 - v / top) * (H - P.t - P.b);
  const pts = series.map((s, i) => [x(i), y(s.value)]);
  const path = pts.map((p, i) => { if (!i) return `M${p[0]},${p[1]}`; const q = pts[i - 1], cx = (q[0] + p[0]) / 2; return `C${cx},${q[1]} ${cx},${p[1]} ${p[0]},${p[1]}`; }).join(" ");
  const area = `${path} L${x(series.length - 1)},${H - P.b} L${x(0)},${H - P.b} Z`;
  const step = Math.max(1, Math.round(series.length / 6));
  const labels = series.map((s, i) => i).filter((i) => i % step === 0 || i === series.length - 1);
  const d = (s) => new Date(s).toLocaleDateString("id-ID", { day: "numeric", month: "short" });
  const onMove = (e) => { const r = e.currentTarget.getBoundingClientRect(); const px = ((e.clientX - r.left) / r.width) * W; setHover(Math.max(0, Math.min(series.length - 1, Math.round(((px - P.l) / (W - P.l - P.r)) * (series.length - 1))))); };
  return (
    <div className="chart" onMouseLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} onMouseMove={onMove} onTouchMove={(e) => onMove(e.touches[0])} role="img" aria-label="Grafik lead harian">
        <defs>
          <linearGradient id="ldA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b5cf6" stopOpacity=".42" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0" /></linearGradient>
          <linearGradient id="ldL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c04bff" /><stop offset="1" stopColor="#3b82f6" /></linearGradient>
        </defs>
        {[0, 1, 2, 3, 4].map((g) => { const v = (top / 4) * g; return <g key={g}><line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,.07)" /><text x={P.l - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#8d8da0">{Math.round(v)}</text></g>; })}
        <path d={area} fill="url(#ldA)" /><path d={path} fill="none" stroke="url(#ldL)" strokeWidth="2.6" strokeLinecap="round" />
        {labels.map((i) => <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="#8d8da0">{d(series[i].date)}</text>)}
        {hover !== null && <g><line x1={x(hover)} x2={x(hover)} y1={P.t} y2={H - P.b} stroke="rgba(255,255,255,.2)" /><circle cx={x(hover)} cy={y(series[hover].value)} r="5" fill="#fff" stroke="#8b5cf6" strokeWidth="2.5" /></g>}
      </svg>
      {hover !== null && <div className="chart-tip" style={{ left: `${(x(hover) / W) * 100}%` }}><b>{series[hover].value} lead</b><small>{d(series[hover].date)}</small></div>}
    </div>
  );
}

function Donut({ value }) {
  const R = 52, C = 2 * Math.PI * R;
  return (
    <div className="ld-donut">
      <svg viewBox="0 0 140 140" width="150" height="150" role="img" aria-label={`Kelengkapan ${value}%`}>
        <defs><linearGradient id="ldD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c04bff" /><stop offset="1" stopColor="#3b82f6" /></linearGradient></defs>
        <circle cx="70" cy="70" r={R} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="14" />
        <motion.circle cx="70" cy="70" r={R} fill="none" stroke="url(#ldD)" strokeWidth="14" strokeLinecap="round" strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - value / 100) }} transition={{ duration: 1, ease: "easeOut" }} transform="rotate(-90 70 70)" />
        <text x="70" y="76" textAnchor="middle" fontSize="26" fontWeight="700" fill="#fff">{value}%</text>
      </svg>
    </div>
  );
}

function Bars({ rows, color = "#8b5cf6" }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  if (!rows.length || !rows.some((r) => r.value)) return <p className="ld-empty">Belum ada data</p>;
  return <ul className="ld-bars">{rows.map((r) => (
    <li key={r.label}><span>{r.label}</span><div><motion.i style={{ background: color }} initial={{ width: 0 }} animate={{ width: `${(r.value / max) * 100}%` }} transition={{ duration: 0.7 }} /></div><b>{r.value}</b></li>
  ))}</ul>;
}

export default function LeadAnalytics() {
  const toast = useToast();
  const [days, setDays] = useState(30);
  const [audience, setAudience] = useState("all");
  const [stats, setStats] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setBusy(true);
    try { const r = await api(`/api/admin/leads?days=${days}&audience=${audience}`); setStats(r.stats); }
    catch (e) { toast.error(e.message); } finally { setBusy(false); }
  }, [days, audience, toast]);
  useEffect(() => { load(); }, [load]);

  async function demo(action) {
    try { await api("/api/admin/leads/demo", { method: "POST", body: { action } }); toast(action === "seed" ? "Data contoh dimuat" : "Data contoh dihapus"); load(); }
    catch (e) { toast.error(e.message); }
  }

  const s = stats;
  const label = days === 0 ? "Semua waktu" : `${days} hari terakhir`;
  return (
    <div className="page">
      <div className="page-head">
        <div><h1>Lead Analytics</h1><p className="muted">Pantau lead dari bubble form: Recruiter, Corporate, dan UMKM.</p></div>
        <div className="ld-controls">
          <div className="seg">{[7, 30, 90].map((d) => <button key={d} className={days === d ? "on" : ""} onClick={() => setDays(d)}>{d} hari</button>)}</div>
          <select className="ld-select" value={audience} onChange={(e) => setAudience(e.target.value)} aria-label="Filter audiens">
            <option value="all">Semua audiens</option>{AUDIENCE_KEYS.map((k) => <option key={k} value={k}>{AUDIENCES[k].label}</option>)}
          </select>
          <button className="abtn ghost sm" onClick={load} disabled={busy}>{busy ? <Spinner size={14} /> : <AIcon name="bolt" size={14} />} Segarkan</button>
        </div>
      </div>

      {!s ? <div className="center-pad"><Spinner size={26} /></div> : (<>
        <div className="ld-kpis">
          <Kpi i={0} icon="users" value={s.kpi.total} label="Lead masuk" hint={s.delta !== null ? `${s.delta >= 0 ? "▲" : "▼"} ${Math.abs(s.delta)}% vs periode lalu` : label} />
          <Kpi i={1} icon="phone" value={s.kpi.whatsapp} label="Chat WhatsApp" hint="Mengisi nomor WA" hot />
          <Kpi i={2} icon="check" value={s.kpi.complete} label="Detail lengkap" hint="Kelengkapan ≥ 75%" />
          <Kpi i={3} icon="bell" value={s.kpi.inProgress} label="Sedang diproses" hint="Dihubungi + meeting" />
          <Kpi i={4} icon="sparkle" value={s.kpi.won} label="Deal" hint="Status deal" />
        </div>

        <div className="ld-grid">
          <section className="card">
            <div className="card-head"><h2>Lead harian</h2><span className="pill dim">{label}</span></div>
            {s.total ? <LineChart series={s.series} /> : <p className="ld-empty tall">Belum ada lead di periode ini. <button className="ld-link" onClick={() => demo("seed")}>Muat data contoh</button></p>}
          </section>
          <section className="card">
            <div className="card-head"><h2>Kelengkapan detail</h2><span className="pill blue">form 2 tahap</span></div>
            <Donut value={s.avgCompleteness} />
            <p className="muted ld-cap">Rata-rata kolom yang diisi pengunjung. Makin tinggi, makin siap ditindaklanjuti.</p>
          </section>
        </div>

        <div className="ld-grid3">
          <section className="card"><div className="card-head"><h2>Audiens</h2></div>
            <Bars rows={s.byAudience.map((a) => ({ label: AUDIENCES[a.key].label, value: a.value }))} color="#c04bff" /></section>
          <section className="card"><div className="card-head"><h2>Sumber kunjungan</h2></div><Bars rows={s.bySource.slice(0, 6)} color="#3b82f6" /></section>
          <section className="card"><div className="card-head"><h2>Perangkat</h2></div><Bars rows={s.byDevice} color="#34d399" /></section>
          <section className="card"><div className="card-head"><h2>Halaman asal form</h2></div><Bars rows={s.byPage} color="#f59e0b" /></section>
          <section className="card"><div className="card-head"><h2>Campaign (UTM)</h2></div><Bars rows={s.byCampaign} color="#f472b6" /></section>
          <section className="card"><div className="card-head"><h2>Funnel status</h2></div>
            <Bars rows={STATUSES.map((t) => ({ label: t.label, value: s.statusCount[t.key] || 0 }))} color="#8b5cf6" /></section>
        </div>

        <div className="ld-foot">
          <Link href="/admin/leads/data" className="abtn grad"><AIcon name="users" size={16} /> Buka Data Leads</Link>
          <button className="abtn ghost sm" onClick={() => demo("seed")}>Muat data contoh</button>
          <button className="abtn ghost sm" onClick={() => demo("clear")}>Hapus data contoh</button>
        </div>
      </>)}
    </div>
  );
}
