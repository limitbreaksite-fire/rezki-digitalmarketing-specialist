"use client";
import { useEffect, useState } from "react";
import AIcon from "@/components/admin/AIcon";
import { ImageField } from "@/components/admin/MediaPicker";
import { Spinner, Tags, useConfirm, useToast } from "@/components/admin/ui";
import { api } from "@/lib/api";

const blank = () => ({ id: `x${Date.now().toString(36)}`, company: "", org: "", role: "", period: "", years: 1, location: "", image: "", current: false, summary: "", highlights: [], tags: [], metrics: [] });
const metricsToText = (m = []) => m.map((x) => `${x.value} | ${x.label}`).join("\n");
const textToMetrics = (t) => t.split("\n").map((l) => { const [v, ...r] = l.split("|"); return { value: (v || "").trim(), label: r.join("|").trim() }; });

export default function ExperienceAdmin() {
  const toast = useToast(), confirm = useConfirm();
  const [x, setX] = useState(null);
  const [mt, setMt] = useState({}); // teks mentah metrik per item (agar baris kosong tidak hilang saat mengetik)
  const [busy, setBusy] = useState(false);

  useEffect(() => { api("/api/admin/experience").then((d) => { setX(d); setMt(Object.fromEntries(d.items.map((i) => [i.id, metricsToText(i.metrics)]))); }).catch((e) => toast.error(e.message)); }, [toast]);

  const upItem = (i, patch) => setX((s) => ({ ...s, items: s.items.map((it, k) => (k === i ? { ...it, ...patch } : it)) }));
  const move = (arr, i, d) => { const a = [...arr]; const j = i + d; if (j < 0 || j >= a.length) return a; [a[i], a[j]] = [a[j], a[i]]; return a; };
  const upSlide = (i, patch) => setX((s) => ({ ...s, gallery: s.gallery.map((g, k) => (k === i ? { ...g, ...patch } : g)) }));

  async function save(e) {
    e.preventDefault(); setBusy(true);
    try {
      const body = { ...x, items: x.items.map((it) => ({ ...it, metrics: textToMetrics(mt[it.id] ?? metricsToText(it.metrics)) })) };
      const d = await api("/api/admin/experience", { method: "PUT", body });
      setX(d); setMt(Object.fromEntries(d.items.map((i) => [i.id, metricsToText(i.metrics)]))); toast("Halaman Experience disimpan");
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }
  async function del(kind, i) {
    if (!(await confirm({ title: "Hapus?", message: "Item ini akan dihapus dari halaman.", danger: true, confirmLabel: "Hapus" }))) return;
    setX((s) => ({ ...s, [kind]: s[kind].filter((_, k) => k !== i) }));
  }

  if (!x) return <div className="center-pad"><Spinner size={26} /></div>;
  return (
    <form className="page" onSubmit={save}>
      <div className="page-head">
        <div><h1>Work Experience</h1><p className="muted">Atur timeline, slide portofolio, dan video di halaman <a href="/experience" target="_blank" rel="noopener noreferrer" className="ld-link">/experience</a>.</p></div>
        <button className="abtn grad" disabled={busy}>{busy ? <Spinner size={14} /> : <AIcon name="save" size={16} />} Simpan</button>
      </div>

      <section className="card">
        <h2 className="card-title">Pengantar</h2>
        <div className="field"><label htmlFor="xi">Teks pengantar di bagian atas halaman</label><textarea id="xi" rows={3} maxLength={400} value={x.intro} onChange={(e) => setX({ ...x, intro: e.target.value })} /></div>
      </section>

      <section className="card">
        <div className="card-head"><h2>Timeline pengalaman</h2><button type="button" className="abtn ghost sm" onClick={() => { const n = blank(); setX({ ...x, items: [...x.items, n] }); setMt({ ...mt, [n.id]: "" }); }}><AIcon name="plus" size={14} /> Tambah</button></div>
        <p className="muted" style={{ marginBottom: 14 }}>Urutan dari atas = pengalaman paling lama, bawah = paling baru. Angka metrik opsional, isi hanya yang benar-benar kamu punya (format: <code>3.2x | ROAS</code>, satu per baris).</p>
        <div className="xa-list">
          {x.items.map((it, i) => (
            <div className="xa-item" key={it.id}>
              <div className="xa-bar"><b>{it.role || "Pengalaman baru"}{it.company ? ` · ${it.company}` : ""}</b>
                <span>
                  <button type="button" className="icon-btn" aria-label="Naik" onClick={() => setX({ ...x, items: move(x.items, i, -1) })}><AIcon name="chevron" size={16} className="xa-up" /></button>
                  <button type="button" className="icon-btn" aria-label="Turun" onClick={() => setX({ ...x, items: move(x.items, i, 1) })}><AIcon name="chevron" size={16} /></button>
                  <button type="button" className="icon-btn" aria-label="Hapus" onClick={() => del("items", i)}><AIcon name="trash" size={16} /></button>
                </span></div>
              <div className="form-grid">
                <div className="field"><label>Posisi / jabatan</label><input value={it.role} maxLength={80} onChange={(e) => upItem(i, { role: e.target.value })} /></div>
                <div className="field"><label>Perusahaan</label><input value={it.company} maxLength={80} onChange={(e) => upItem(i, { company: e.target.value })} /></div>
                <div className="field"><label>Nama badan hukum (opsional)</label><input value={it.org} maxLength={80} placeholder="PT …" onChange={(e) => upItem(i, { org: e.target.value })} /></div>
                <div className="field"><label>Lokasi</label><input value={it.location} maxLength={60} onChange={(e) => upItem(i, { location: e.target.value })} /></div>
                <div className="field"><label>Periode (teks bebas)</label><input value={it.period} maxLength={60} placeholder="mis. Feb 2026 – Jan 2027" onChange={(e) => upItem(i, { period: e.target.value })} /></div>
                <div className="field"><label>Lama (tahun)</label><input type="number" min="0" max="40" step="1" value={it.years} onChange={(e) => upItem(i, { years: e.target.value })} /><small className="hint">Dipakai untuk total tahun di bagian atas.</small></div>
                <div className="field span2"><label className="xa-check"><input type="checkbox" checked={it.current} onChange={(e) => upItem(i, { current: e.target.checked })} /> Posisi saat ini (tampil titik hijau berdenyut)</label></div>
                <div className="span2"><ImageField label="Gambar siluet (opsional)" value={it.image} onChange={(url) => upItem(i, { image: url })} hint="Paling bagus PNG/WebP transparan berisi siluet orang atau objek. Menyatu di sisi kanan kartu." /></div>
                <div className="field span2"><label>Ringkasan</label><textarea rows={2} maxLength={400} value={it.summary} onChange={(e) => upItem(i, { summary: e.target.value })} /></div>
                <div className="field span2"><label>Poin pencapaian (satu per baris)</label><textarea rows={4} value={it.highlights.join("\n")} onChange={(e) => upItem(i, { highlights: e.target.value.split("\n") })} /></div>
                <div className="field"><label>Tag keahlian</label><Tags value={it.tags} onChange={(v) => upItem(i, { tags: v })} max={8} /></div>
                <div className="field"><label>Metrik (opsional)</label><textarea rows={3} placeholder={"3.2x | ROAS\n-40% | Cost per lead"} value={mt[it.id] ?? metricsToText(it.metrics)} onChange={(e) => setMt({ ...mt, [it.id]: e.target.value })} /></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="card-head"><h2>Slide portofolio</h2><button type="button" className="abtn ghost sm" onClick={() => setX({ ...x, gallery: [...x.gallery, { image: "", title: "", caption: "" }] })}><AIcon name="plus" size={14} /> Tambah slide</button></div>
        <div className="field" style={{ marginBottom: 14 }}><label>Judul bagian</label><input value={x.galleryTitle} maxLength={60} onChange={(e) => setX({ ...x, galleryTitle: e.target.value })} /></div>
        {!x.gallery.length && <p className="muted">Belum ada slide. Tambahkan gambar hasil kampanye, dashboard, atau kreatif (disarankan rasio 16:9).</p>}
        <div className="xa-list">
          {x.gallery.map((g, i) => (
            <div className="xa-item" key={i}>
              <div className="xa-bar"><b>Slide {i + 1}</b>
                <span>
                  <button type="button" className="icon-btn" aria-label="Naik" onClick={() => setX({ ...x, gallery: move(x.gallery, i, -1) })}><AIcon name="chevron" size={16} className="xa-up" /></button>
                  <button type="button" className="icon-btn" aria-label="Turun" onClick={() => setX({ ...x, gallery: move(x.gallery, i, 1) })}><AIcon name="chevron" size={16} /></button>
                  <button type="button" className="icon-btn" aria-label="Hapus" onClick={() => del("gallery", i)}><AIcon name="trash" size={16} /></button>
                </span></div>
              <div className="form-grid">
                <ImageField label="Gambar" value={g.image} onChange={(url) => upSlide(i, { image: url })} />
                <div className="field"><label>Judul</label><input value={g.title} maxLength={70} onChange={(e) => upSlide(i, { title: e.target.value })} /><label style={{ marginTop: 10 }}>Keterangan</label><input value={g.caption} maxLength={180} onChange={(e) => upSlide(i, { caption: e.target.value })} /></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="card-title">Video (1 slot, bisa diganti kapan saja)</h2>
        <div className="form-grid">
          <ImageField label="File video" type="video" value={x.video.src} onChange={(url) => setX({ ...x, video: { ...x.video, src: url } })} hint="Unggah lewat Media Library (MP4 disarankan, ≤ 50 MB)." />
          <ImageField label="Poster / sampul (opsional)" value={x.video.poster} onChange={(url) => setX({ ...x, video: { ...x.video, poster: url } })} />
          <div className="field"><label>Judul bagian</label><input value={x.videoTitle} maxLength={60} onChange={(e) => setX({ ...x, videoTitle: e.target.value })} /></div>
          <div className="field"><label>Judul video</label><input value={x.video.title} maxLength={80} onChange={(e) => setX({ ...x, video: { ...x.video, title: e.target.value } })} /></div>
          <div className="field span2"><label>Keterangan video</label><input value={x.video.caption} maxLength={220} onChange={(e) => setX({ ...x, video: { ...x.video, caption: e.target.value } })} /></div>
        </div>
      </section>
    </form>
  );
}
