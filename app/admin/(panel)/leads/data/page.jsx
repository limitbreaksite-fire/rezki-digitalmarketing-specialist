"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import AIcon from "@/components/admin/AIcon";
import { Empty, Modal, Spinner, useConfirm, useToast } from "@/components/admin/ui";
import { api, fmtDateTime } from "@/lib/api";
import { AUDIENCES, AUDIENCE_KEYS, STATUSES, fieldLabel } from "@/lib/leadSchema";

const statusLabel = Object.fromEntries(STATUSES.map((s) => [s.key, s.label]));
const tone = { new: "blue", contacted: "amber", meeting: "dim", won: "green", lost: "gray" };

function Detail({ lead, onClose, onSaved }) {
  const toast = useToast();
  const [status, setStatus] = useState(lead.status);
  const [notes, setNotes] = useState(lead.notes || "");
  const [busy, setBusy] = useState(false);
  const def = AUDIENCES[lead.audience];
  const wa = lead.data?.whatsapp ? `https://wa.me/${lead.data.whatsapp}` : "";
  async function save() {
    setBusy(true);
    try { const r = await api(`/api/admin/leads/${lead.id}`, { method: "PATCH", body: { status, notes } }); toast("Tersimpan"); onSaved(r.lead); onClose(); }
    catch (e) { toast.error(e.message); setBusy(false); }
  }
  return (
    <Modal title={`${lead.data?.name || "Lead"} · ${def?.label || lead.audience}`} onClose={onClose} size="lg"
      footer={<><button className="abtn ghost" onClick={onClose}>Tutup</button><button className="abtn grad" onClick={save} disabled={busy}>{busy ? "Menyimpan…" : "Simpan"}</button></>}>
      <div className="ld-detail">
        <div className="ld-meta">
          <span className={`pill ${tone[lead.status]}`}>{statusLabel[lead.status]}</span>
          <span className="pill gray">{fmtDateTime(lead.createdAt)}</span>
          <span className="pill gray">Kelengkapan {lead.completeness}%</span>
          {wa && <a className="abtn sm primary" href={wa} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a>}
          {lead.data?.email && <a className="abtn sm ghost" href={`mailto:${lead.data.email}`}>Email</a>}
        </div>
        <dl className="ld-dl">
          {def?.fields.map((f) => { const v = lead.data?.[f.key]; const empty = Array.isArray(v) ? !v.length : !v; return (
            <div key={f.key} className={f.type === "textarea" ? "wide" : ""}><dt>{f.label}</dt><dd className={empty ? "dim" : ""}>{empty ? "—" : Array.isArray(v) ? v.join(", ") : v}</dd></div>
          ); })}
          <div><dt>Halaman asal</dt><dd>{lead.page || "/"}</dd></div>
          <div><dt>Sumber</dt><dd>{lead.utm?.source || lead.referrer || "Langsung"}{lead.utm?.campaign ? ` · ${lead.utm.campaign}` : ""}</dd></div>
          <div><dt>Perangkat</dt><dd>{lead.device}</dd></div>
        </dl>
        <div className="form-grid">
          <div className="field"><label htmlFor="ls">Status</label>
            <select id="ls" value={status} onChange={(e) => setStatus(e.target.value)}>{STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}</select></div>
          <div className="field span2"><label htmlFor="ln">Catatan internal</label><textarea id="ln" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={2000} /></div>
        </div>
      </div>
    </Modal>
  );
}

export default function DataLeads() {
  const toast = useToast(), confirm = useConfirm();
  const [rows, setRows] = useState(null);
  const [q, setQ] = useState(""), [aud, setAud] = useState("all"), [st, setSt] = useState("all");
  const [open, setOpen] = useState(null);

  const load = useCallback(async () => { try { setRows((await api("/api/admin/leads?days=0")).leads); } catch (e) { toast.error(e.message); setRows([]); } }, [toast]);
  useEffect(() => { load(); }, [load]);

  const list = useMemo(() => (rows || []).filter((l) => (aud === "all" || l.audience === aud) && (st === "all" || l.status === st) &&
    (!q || JSON.stringify([l.data, l.page]).toLowerCase().includes(q.toLowerCase()))), [rows, q, aud, st]);

  async function quick(l, status) {
    try { const r = await api(`/api/admin/leads/${l.id}`, { method: "PATCH", body: { status } }); setRows((x) => x.map((i) => (i.id === l.id ? r.lead : i))); }
    catch (e) { toast.error(e.message); }
  }
  async function del(l) {
    if (!(await confirm({ title: "Hapus lead ini?", message: `${l.data?.name || "Lead"} akan dihapus permanen.`, danger: true, confirmLabel: "Hapus" }))) return;
    try { await api(`/api/admin/leads/${l.id}`, { method: "DELETE" }); setRows((x) => x.filter((i) => i.id !== l.id)); toast("Lead dihapus"); }
    catch (e) { toast.error(e.message); }
  }

  return (
    <div className="page">
      <div className="page-head">
        <div><h1>Data Leads</h1><p className="muted">{rows ? `${list.length} dari ${rows.length} lead` : "Memuat…"}</p></div>
        <a className="abtn ghost" href="/api/admin/leads/export"><AIcon name="upload" size={15} /> Ekspor CSV</a>
      </div>
      <div className="toolbar">
        <label className="search"><AIcon name="search" size={16} /><input placeholder="Cari nama, perusahaan, email…" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <div className="ld-controls">
          <select className="ld-select" value={aud} onChange={(e) => setAud(e.target.value)} aria-label="Audiens"><option value="all">Semua audiens</option>{AUDIENCE_KEYS.map((k) => <option key={k} value={k}>{AUDIENCES[k].label}</option>)}</select>
          <select className="ld-select" value={st} onChange={(e) => setSt(e.target.value)} aria-label="Status"><option value="all">Semua status</option>{STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}</select>
        </div>
      </div>
      {!rows ? <div className="center-pad"><Spinner size={26} /></div> : !list.length ? (
        <Empty icon="users" title="Belum ada lead">Lead dari bubble form akan muncul di sini.</Empty>
      ) : (
        <div className="card flush ld-table-wrap">
          <table className="ld-table">
            <thead><tr><th>Tanggal</th><th>Nama</th><th>Audiens</th><th>Perusahaan / usaha</th><th>Kelengkapan</th><th>Status</th><th /></tr></thead>
            <tbody>{list.map((l) => (
              <tr key={l.id} onClick={() => setOpen(l)}>
                <td data-l="Tanggal">{fmtDateTime(l.createdAt)}</td>
                <td data-l="Nama"><b>{l.data?.name}</b><small>{l.data?.whatsapp || l.data?.email}</small></td>
                <td data-l="Audiens"><span className="pill" style={{ color: AUDIENCES[l.audience]?.color }}>{AUDIENCES[l.audience]?.label}</span></td>
                <td data-l="Perusahaan">{l.data?.company || l.data?.businessName || "—"}</td>
                <td data-l="Kelengkapan"><span className="ld-meter"><i style={{ width: `${l.completeness}%` }} /></span> {l.completeness}%</td>
                <td data-l="Status" onClick={(e) => e.stopPropagation()}>
                  <select className={`ld-st ${tone[l.status]}`} value={l.status} onChange={(e) => quick(l, e.target.value)} aria-label="Ubah status">{STATUSES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}</select>
                </td>
                <td onClick={(e) => e.stopPropagation()}><button className="icon-btn" onClick={() => del(l)} aria-label="Hapus"><AIcon name="trash" size={16} /></button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {open && <Detail lead={open} onClose={() => setOpen(null)} onSaved={(n) => setRows((x) => x.map((i) => (i.id === n.id ? n : i)))} />}
    </div>
  );
}
