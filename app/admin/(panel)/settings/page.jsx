"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AIcon from "@/components/admin/AIcon";
import { Spinner, useToast } from "@/components/admin/ui";
import { ImageField } from "@/components/admin/MediaPicker";
import { api } from "@/lib/api";

export default function SettingsPage() {
  const toast = useToast();
  const router = useRouter();
  const [s, setS] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { api("/api/admin/settings").then(setS).catch((e) => toast.error(e.message)); }, [toast]);
  if (!s) return <div className="center-pad"><Spinner size={26} /></div>;

  const set = (k) => (e) => setS((x) => ({ ...x, [k]: e.target ? e.target.value : e }));
  const nest = (g, k) => (e) => setS((x) => ({ ...x, [g]: { ...x[g], [k]: e.target ? e.target.value : e } }));

  const STORY_DEFAULT = [["Graphic Design", "Visual foundation."], ["Motion Design", "Bringing ideas to life."], ["Digital Content", "Understanding audience."], ["Marketing Content", "Learning what makes content work."], ["Video Editing", "Finding my main medium."], ["Creative Storytelling", "Where everything comes together."]];
  const stepOf = (i) => (s.story?.steps?.[i]) || {};
  const setStep = (i, k) => (e) => setS((x) => {
    const steps = Array.from({ length: 6 }, (_, n) => ({ title: "", text: "", image: "", video: "", ...(x.story?.steps?.[n] || {}) }));
    steps[i] = { ...steps[i], [k]: e && e.target ? e.target.value : e };
    return { ...x, story: { ...x.story, steps } };
  });

  const PEOPLE_DEFAULT = [["Creative Collaborator", "Photographer"], ["Former Teammate", "Design & Motion"], ["Mentor", "Creative Industry"], ["Friend", "Idea & Support"], ["Client", "Brand Owner"], ["Family", "Support System"]];
  const personOf = (i) => (s.people?.items?.[i]) || {};
  const setPerson = (i, k) => (e) => setS((x) => {
    const items = Array.from({ length: 6 }, (_, n) => ({ role: "", sub: "", bio: "", image: "", ...(x.people?.items?.[n] || {}) }));
    items[i] = { ...items[i], [k]: e && e.target ? e.target.value : e };
    return { ...x, people: { ...x.people, items } };
  });

  const HEADLINE_DEFAULT = [
    { lines: ["I EDIT", "{word},", "NOT JUST", "FOOTAGE."], words: ["STORIES", "MOMENTS", "EMOTIONS", "ENERGY", "MOODS"] },
    { lines: ["I CUT", "{word},", "NOT JUST", "ACTION."], words: ["SPEED", "IMPACT", "POWER", "ADRENALINE"] },
    { lines: ["I SHAPE", "{word},", "NOT JUST", "SCENES."], words: ["ATMOSPHERE", "MOOD", "LIGHT", "SILENCE"] },
    { lines: ["I TURN", "{word}", "INTO", "STORIES."], words: ["MOMENTS", "MEMORIES", "VIBES", "ROUTINES"] },
  ];
  const headOf = (i) => (s.heroHeadlines?.[i]) || {};
  const patchHead = (i, fn) => setS((x) => {
    const arr = Array.from({ length: 4 }, (_, n) => ({ lines: [], words: [], wordsText: undefined, ...(x.heroHeadlines?.[n] || {}) }));
    arr[i] = fn(arr[i]);
    return { ...x, heroHeadlines: arr };
  });
  const setHeadLine = (i, n) => (e) => patchHead(i, (h) => { const lines = [...(h.lines || [])]; while (lines.length < 4) lines.push(""); lines[n] = e.target.value; return { ...h, lines }; });
  const headWords = (i) => (headOf(i).wordsText !== undefined ? headOf(i).wordsText : (headOf(i).words || []).join(", "));
  const setHeadWords = (i) => (e) => patchHead(i, (h) => ({ ...h, wordsText: e.target.value, words: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) }));

  async function save(e) {
    e.preventDefault(); setBusy(true);
    try { setS(await api("/api/admin/settings", { method: "PUT", body: s })); toast("Pengaturan disimpan"); } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  }
  async function logout() { await api("/api/admin/logout", { method: "POST" }).catch(() => {}); router.replace("/admin/login"); }

  return (
    <form className="page" onSubmit={save}>
      <div className="page-head">
        <div><h1>Settings</h1><p className="muted">Identitas website, default SEO, dan media sosial.</p></div>
        <button className="abtn grad" disabled={busy}>{busy ? <Spinner size={14} /> : <AIcon name="save" size={16} />} Simpan</button>
      </div>

      <section className="card"><h2 className="card-title">Umum</h2>
        <div className="form-grid">
          <div className="field"><label htmlFor="sn">Nama situs</label><input id="sn" value={s.siteName} onChange={set("siteName")} /></div>
          <div className="field"><label htmlFor="su">URL situs</label><input id="su" value={s.siteUrl} onChange={set("siteUrl")} placeholder="https://rezz.studio" /></div>
          <div className="field span2"><label htmlFor="st">Tagline</label><input id="st" value={s.tagline} onChange={set("tagline")} /></div>
          <div className="field"><label htmlFor="sl">Lokasi</label><input id="sl" value={s.location} onChange={set("location")} /></div>
          <div className="field"><label htmlFor="se">Email kontak</label><input id="se" type="email" value={s.email} onChange={set("email")} /></div>
          <div className="field"><label htmlFor="swa">Nomor WhatsApp (format 62812…)</label><input id="swa" inputMode="numeric" value={s.whatsapp || ""} onChange={set("whatsapp")} placeholder="62812xxxxxxx" /><small className="hint">Dipakai tombol “Lanjut via WhatsApp” setelah form lead terkirim.</small></div>
          <div className="field"><label htmlFor="sg">Bahasa situs</label><select id="sg" value={s.language} onChange={set("language")}><option value="id">Indonesia (id)</option><option value="en">English (en)</option></select></div>
        </div>
      </section>

      <section className="card"><h2 className="card-title">SEO default</h2>
        <div className="form-grid">
          <div className="field span2"><label htmlFor="mt">Template judul halaman</label><input id="mt" value={s.metaTitleTemplate} onChange={set("metaTitleTemplate")} /><small className="hint">Gunakan <code>%title%</code> untuk judul halaman. Contoh: <code>%title% | Rezz</code></small></div>
          <div className="field span2"><label htmlFor="md">Meta description default</label><textarea id="md" rows={3} value={s.defaultMetaDescription} onChange={set("defaultMetaDescription")} /><small className="hint">{s.defaultMetaDescription.length} karakter (ideal 120–160)</small></div>
          <div className="span2"><ImageField label="Gambar sosial default (OG 1200×630)" value={s.images.ogImage} onChange={nest("images", "ogImage")} hint="Dipakai saat halaman tidak punya gambar sendiri. Default: /og-default.png" /></div>
        </div>
      </section>

      <section className="card"><h2 className="card-title">Penulis</h2>
        <div className="form-grid">
          <div className="field"><label htmlFor="an">Nama penulis default</label><input id="an" value={s.authorName} onChange={set("authorName")} /></div>
          <div className="field"><label htmlFor="au">URL profil penulis</label><input id="au" value={s.authorUrl} onChange={set("authorUrl")} placeholder="https://…" /></div>
        </div>
      </section>

      <section className="card"><h2 className="card-title">Headline hero — 1 headline per slide</h2>
        <p className="muted small" style={{ marginTop: -6 }}>Setiap kali slide hero berpindah, headline ikut berganti. Tulis <code>{"{word}"}</code> di baris tempat kata yang berganti-ganti muncul. Kosongkan semua baris untuk memakai teks bawaan.</p>
        <div className="story-admin">
          {HEADLINE_DEFAULT.map((d, i) => (
            <fieldset className="story-admin-item" key={i}>
              <legend>Headline {i + 1} — slide {i + 1}</legend>
              <div className="form-grid">
                {[0, 1, 2, 3].map((n) => (
                  <div className="field" key={n}><label htmlFor={`hh-${i}-${n}`}>Baris {n + 1}</label><input id={`hh-${i}-${n}`} value={headOf(i).lines?.[n] || ""} onChange={setHeadLine(i, n)} placeholder={d.lines[n]} /></div>
                ))}
                <div className="field span2"><label htmlFor={`hw-${i}`}>Kata yang berganti (pisahkan dengan koma)</label><input id={`hw-${i}`} value={headWords(i)} onChange={setHeadWords(i)} placeholder={d.words.join(", ")} /><small className="hint">Pakai kata pendek (maks. ~10 huruf) supaya muat di HP.</small></div>
              </div>
            </fieldset>
          ))}
        </div>
      </section>

      <section className="card"><h2 className="card-title">Foto website</h2>
        <div className="form-grid">
          <ImageField label="Potret di Home (About the Editor)" value={s.images.heroPortrait} onChange={nest("images", "heroPortrait")} hint="Pakai PNG transparan (tanpa background), rasio portrait 4:5. Subjek menempel di bawah." />
          <ImageField label="Foto hero halaman About" value={s.images.aboutHero} onChange={nest("images", "aboutHero")} hint="Landscape, subjek di sisi kanan." />
        </div>
      </section>

      <section className="card"><h2 className="card-title">My Story — kartu di halaman About</h2>
        <div className="field"><label>Bentuk sudut kartu</label>
          <div className="seg" role="radiogroup" aria-label="Bentuk sudut kartu">
            {[["rounded", "Rounded"], ["square", "Square"]].map(([v, l]) => (
              <button type="button" key={v} role="radio" aria-checked={(s.story?.corner || "rounded") === v} className={(s.story?.corner || "rounded") === v ? "on" : ""} onClick={() => setS((x) => ({ ...x, story: { ...x.story, corner: v } }))}>{l}</button>
            ))}
          </div>
          <small className="hint">Rounded = sudut membulat. Square = sudut tajam/kotak.</small>
        </div>
        <div className="story-admin">
          {STORY_DEFAULT.map(([t, d], i) => (
            <fieldset className="story-admin-item" key={i}>
              <legend>Kartu {String(i + 1).padStart(2, "0")}</legend>
              <div className="form-grid">
                <div className="field"><label htmlFor={`sy-t${i}`}>Judul</label><input id={`sy-t${i}`} value={stepOf(i).title || ""} onChange={setStep(i, "title")} placeholder={t} /></div>
                <div className="field"><label htmlFor={`sy-d${i}`}>Deskripsi</label><input id={`sy-d${i}`} value={stepOf(i).text || ""} onChange={setStep(i, "text")} placeholder={d} /></div>
                <ImageField label="Gambar" value={stepOf(i).image || ""} onChange={setStep(i, "image")} hint="Kosong = gambar contoh bawaan. Dipakai juga sebagai poster video." />
                <ImageField type="video" label="Video preview (looping)" value={stepOf(i).video || ""} onChange={setStep(i, "video")} hint="MP4/WEBM, tanpa suara, otomatis loop. Disarankan 5–10 detik, di bawah 8MB." />
              </div>
            </fieldset>
          ))}
        </div>
      </section>

      <section className="card"><h2 className="card-title">Kartu profil — "The People Behind the Work"</h2>
        <div className="field"><label>Bentuk sudut kartu</label>
          <div className="seg" role="radiogroup" aria-label="Bentuk sudut kartu profil">
            {[["rounded", "Rounded"], ["square", "Square"]].map(([v, l]) => (
              <button type="button" key={v} role="radio" aria-checked={(s.people?.corner || "rounded") === v} className={(s.people?.corner || "rounded") === v ? "on" : ""} onClick={() => setS((x) => ({ ...x, people: { ...x.people, corner: v } }))}>{l}</button>
            ))}
          </div>
          <small className="hint">Kartu bisa diklik untuk dibalik (flip) dan menampilkan jabatan serta bio singkat.</small>
        </div>
        <div className="story-admin">
          {PEOPLE_DEFAULT.map(([r, d], i) => (
            <fieldset className="story-admin-item" key={i}>
              <legend>Profil {String(i + 1).padStart(2, "0")}</legend>
              <div className="form-grid">
                <div className="field"><label htmlFor={`pp-r${i}`}>Nama / headline</label><input id={`pp-r${i}`} value={personOf(i).role || ""} onChange={setPerson(i, "role")} placeholder={r} /></div>
                <div className="field"><label htmlFor={`pp-s${i}`}>Jabatan / sub headline</label><input id={`pp-s${i}`} value={personOf(i).sub || ""} onChange={setPerson(i, "sub")} placeholder={d} /></div>
                <div className="field span2"><label htmlFor={`pp-b${i}`}>Bio singkat</label><textarea id={`pp-b${i}`} rows={3} maxLength={400} value={personOf(i).bio || ""} onChange={setPerson(i, "bio")} placeholder="Kosong = teks contoh bawaan" /></div>
                <div className="span2"><ImageField label="Foto" value={personOf(i).image || ""} onChange={setPerson(i, "image")} hint="Rasio portrait (5:8), subjek di tengah atas. Kosong = placeholder." /></div>
              </div>
            </fieldset>
          ))}
        </div>
      </section>

      <section className="card"><h2 className="card-title">Media sosial</h2>
        <div className="form-grid">
          {["linkedin", "instagram", "tiktok", "threads", "youtube"].map((k) => (
            <div className="field" key={k}><label htmlFor={`so-${k}`}>{k[0].toUpperCase() + k.slice(1)}</label><input id={`so-${k}`} value={s.social[k] || ""} onChange={nest("social", k)} placeholder="https://…" /></div>
          ))}
        </div>
      </section>

      <section className="card"><h2 className="card-title">Keamanan</h2>
        <p className="muted">Password dashboard diatur lewat variabel environment <code>ADMIN_PASSWORD</code> di server (bukan disimpan di database). Ubah di <code>.env.local</code> lalu restart server.</p>
        <button type="button" className="abtn ghost" onClick={logout}><AIcon name="logout" size={16} /> Keluar dari dashboard</button>
      </section>
    </form>
  );
}
