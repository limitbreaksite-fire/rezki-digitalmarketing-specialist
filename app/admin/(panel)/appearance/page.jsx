"use client";
import { useEffect, useState } from "react";
import AIcon from "@/components/admin/AIcon";
import { ImageField } from "@/components/admin/MediaPicker";
import { Spinner, useToast } from "@/components/admin/ui";
import { api } from "@/lib/api";

const LANGS = [["en", "English"], ["id", "Bahasa Indonesia"]];
const move = (arr, i, d) => { const a = [...arr]; const j = i + d; if (j < 0 || j >= a.length) return a; [a[i], a[j]] = [a[j], a[i]]; return a; };

function Preview({ line, words }) {
  const parts = []; const re = /\*([^*]+)\*|\{word\}/gi; let last = 0, m, k = 0;
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push(<span key={k++}>{line.slice(last, m.index)}</span>);
    parts.push(<b key={k++} className="ap-hl">{m[1] || words[0] || "…"}</b>);
    last = re.lastIndex;
  }
  if (last < line.length) parts.push(<span key={k++}>{line.slice(last)}</span>);
  return <div className="ap-prev">{parts}</div>;
}

export default function AppearanceAdmin() {
  const toast = useToast();
  const [d, setD] = useState(null);
  const [lang, setLang] = useState("en");
  const [wt, setWt] = useState({ en: undefined, id: undefined }); // teks mentah daftar kata
  const [busy, setBusy] = useState(false);

  useEffect(() => { api("/api/admin/appearance").then(setD).catch((e) => toast.error(e.message)); }, [toast]);
  if (!d) return <div className="center-pad"><Spinner size={26} /></div>;

  const M = d.mindset[lang];
  const setM = (patch) => setD((x) => ({ ...x, mindset: { ...x.mindset, [lang]: { ...x.mindset[lang], ...patch } } }));
  const setLine = (n) => (e) => { const lines = [...M.lines]; while (lines.length < 2) lines.push(""); lines[n] = e.target.value; setM({ lines }); };
  const wordsText = wt[lang] !== undefined ? wt[lang] : M.words.join(", ");
  const setWords = (e) => { setWt({ ...wt, [lang]: e.target.value }); setM({ words: e.target.value.split(/[,\n]/).map((t) => t.trim()).filter(Boolean) }); };
  const reset = () => { setM({ ...d.defaults[lang] }); setWt({ ...wt, [lang]: undefined }); };

  const B = d.aboutBg;
  const setB = (patch) => setD((x) => ({ ...x, aboutBg: { ...x.aboutBg, ...patch } }));
  const upItem = (i, patch) => setB({ items: B.items.map((it, k) => (k === i ? { ...it, ...patch } : it)) });

  async function save(e) {
    e.preventDefault();
    const sub = e.nativeEvent?.submitter;
    if (sub && sub.dataset.save !== "1") return;
    setBusy(true);
    try { const r = await api("/api/admin/appearance", { method: "PUT", body: { mindset: d.mindset, aboutBg: d.aboutBg } }); setD(r); setWt({ en: undefined, id: undefined }); toast("Tampilan disimpan"); }
    catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }

  const first = B.items[0];
  return (
    <form className="page" onSubmit={save}>
      <div className="page-head">
        <div><h1>Tampilan</h1><p className="muted">Atur teks headline Mindset di beranda dan background halaman <a href="/work" target="_blank" rel="noreferrer">About Me</a>.</p></div>
        <button data-save="1" className="abtn grad" disabled={busy}>{busy ? <Spinner size={14} /> : <AIcon name="save" size={16} />} Simpan</button>
      </div>

      <section className="card">
        <div className="card-head"><h2>Headline Mindset (beranda)</h2>
          <span style={{ display: "inline-flex", gap: 8 }}>
            {LANGS.map(([k, l]) => <button key={k} type="button" className={`abtn sm ${lang === k ? "grad" : "ghost"}`} onClick={() => setLang(k)}>{l}</button>)}
          </span>
        </div>
        <p className="muted" style={{ marginBottom: 14 }}>
          Tulis <code>*kata*</code> (diapit bintang) untuk kata yang di-highlight dengan warna dan animasi. Tulis <code>{"{word}"}</code> untuk posisi kata yang berganti-ganti (slide ke kanan) — daftar katanya di bawah. Teks otomatis jadi huruf kapital.
        </p>
        <div className="form-grid">
          <div className="field span2"><label>Baris 1</label><input maxLength={100} value={M.lines[0] || ""} onChange={setLine(0)} /><Preview line={M.lines[0] || ""} words={M.words} /></div>
          <div className="field span2"><label>Baris 2 (gaya outline)</label><input maxLength={100} value={M.lines[1] || ""} onChange={setLine(1)} /><Preview line={M.lines[1] || ""} words={M.words} /></div>
          <div className="field span2"><label>Kata yang berganti-ganti ({"{word}"}) — pisahkan dengan koma</label><input value={wordsText} onChange={setWords} placeholder="CONVERT, SCALE, WORK" /></div>
        </div>
        <button type="button" className="abtn ghost sm" onClick={reset}>Kembalikan ke bawaan ({lang.toUpperCase()})</button>
      </section>

      <section className="card">
        <div className="card-head"><h2>Background halaman About Me</h2>
          <button type="button" className="abtn ghost sm" onClick={() => setB({ items: [...B.items, { type: "image", src: "" }].slice(0, 8) })}><AIcon name="plus" size={14} /> Tambah background</button>
        </div>
        <p className="muted" style={{ marginBottom: 14 }}>Gambar atau video. Kalau lebih dari satu, background berganti otomatis dengan efek fade. Kosongkan semua untuk memakai background polos.</p>
        <div className="xa-list">
          {B.items.map((it, i) => (
            <div className="xa-item" key={i}>
              <div className="xa-bar"><b>Background {i + 1}</b>
                <span>
                  <button type="button" className="icon-btn" aria-label="Naik" onClick={() => setB({ items: move(B.items, i, -1) })}><AIcon name="chevron" size={16} className="xa-up" /></button>
                  <button type="button" className="icon-btn" aria-label="Turun" onClick={() => setB({ items: move(B.items, i, 1) })}><AIcon name="chevron" size={16} /></button>
                  <button type="button" className="icon-btn" aria-label="Hapus" onClick={() => setB({ items: B.items.filter((_, k) => k !== i) })}><AIcon name="trash" size={16} /></button>
                </span></div>
              <div className="form-grid">
                <div className="field"><label>Jenis</label>
                  <select value={it.type} onChange={(e) => upItem(i, { type: e.target.value, src: "" })}><option value="image">Gambar</option><option value="video">Video</option></select></div>
                <div className="span2"><ImageField label={it.type === "video" ? "File video" : "Gambar"} type={it.type} value={it.src} onChange={(url) => upItem(i, { src: url })} hint={it.type === "video" ? "MP4/WebM, disarankan ≤ 15 MB dan tanpa suara." : "Disarankan 1920×1080 atau lebih, gambar gelap atau berkontras rendah."} /></div>
              </div>
            </div>
          ))}
          {B.items.length === 0 && <p className="muted">Belum ada background. Klik “Tambah background”.</p>}
        </div>

        <div className="form-grid" style={{ marginTop: 18 }}>
          <div className="field"><label htmlFor="op">Opacity background: <b>{B.opacity}%</b></label><input id="op" type="range" min="0" max="100" step="1" value={B.opacity} onChange={(e) => setB({ opacity: +e.target.value })} /></div>
          <div className="field"><label htmlFor="bl">Blur: <b>{B.blur}px</b></label><input id="bl" type="range" min="0" max="40" step="1" value={B.blur} onChange={(e) => setB({ blur: +e.target.value })} /></div>
          <div className="field"><label htmlFor="iv">Ganti setiap (detik)</label><input id="iv" type="number" min="3" max="60" value={B.interval} onChange={(e) => setB({ interval: +e.target.value })} disabled={B.items.length < 2} /></div>
        </div>

        <div className="ap-demo" aria-label="Pratinjau">
          {first?.src && (first.type === "video" ? <video src={first.src} muted autoPlay loop playsInline style={{ opacity: B.opacity / 100, filter: `blur(${B.blur / 4}px)` }} /> : <img src={first.src} alt="" style={{ opacity: B.opacity / 100, filter: `blur(${B.blur / 4}px)` }} />)}
          <span>ABOUT ME</span>
        </div>
      </section>
    </form>
  );
}
