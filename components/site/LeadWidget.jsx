"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { AUDIENCES, AUDIENCE_KEYS, WA_NUMBER, buildWaMessage } from "@/lib/leadSchema";

const ICONS = {
  recruiter: <path d="M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0Zm-11 9a7 7 0 0 1 14 0" />,
  corporate: <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 10h5a1 1 0 0 1 1 1v10M8 8h2M8 12h2M8 16h2M3 21h18" />,
  umkm: <path d="M4 10h16l-1-5H5l-1 5Zm1 0v10h14V10M9 20v-5h6v5" />,
};
const Ic = ({ k, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[k]}</svg>
);

function WaButton({ href, onClick, pop = false }) {
  return (
    <motion.a className="lead-wa" href={href} target="_blank" rel="noopener noreferrer" onClick={onClick}
      initial={pop ? { scale: 0.6, opacity: 0, y: 14 } : false} animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 380, damping: 15 }} whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.96 }}>
      <span className="lead-wa-ic">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.5A9.9 9.9 0 1 0 12.04 2Zm5.8 14.1c-.25.7-1.45 1.35-2 1.4-.5.07-1.14.1-1.84-.12a16.6 16.6 0 0 1-1.67-.62c-2.94-1.27-4.85-4.2-5-4.4-.14-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.17 1.03-2.46.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.5.25.6.85 2.07.92 2.22.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.32.38-.45.51-.15.15-.3.3-.13.6.17.3.77 1.27 1.65 2.05 1.14 1 2.1 1.32 2.4 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" /></svg>
      </span>
      <span className="lead-wa-tx"><b>Chat via WhatsApp</b><small>Pesan sudah disiapkan otomatis</small></span>
      <svg className="lead-wa-ar" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    </motion.a>
  );
}

export default function LeadWidget({ whatsapp = WA_NUMBER }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [audience, setAudience] = useState(null);
  const [step, setStep] = useState(1);
  const [data, setData] = useState({});
  const [errors, setErrors] = useState({});
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState("");
  const [state, setState] = useState("idle"); // idle | sending | done
  const [serverErr, setServerErr] = useState("");
  const openedAt = useRef(0);
  const bodyRef = useRef(null);

  const def = audience ? AUDIENCES[audience] : null;
  const fields = useMemo(() => (def ? def.fields.filter((f) => f.step === step) : []), [def, step]);
  const hidden = pathname?.startsWith("/admin");

  // simpan UTM sesi pertama
  useEffect(() => {
    try {
      const p = new URLSearchParams(location.search);
      const utm = {};
      for (const k of ["source", "medium", "campaign"]) { const v = p.get(`utm_${k}`); if (v) utm[`utm_${k}`] = v; }
      if (Object.keys(utm).length) sessionStorage.setItem("rz_utm", JSON.stringify(utm));
      if (!sessionStorage.getItem("rz_ref")) sessionStorage.setItem("rz_ref", document.referrer || "");
    } catch {}
  }, []);

  // Esc menutup panel
  useEffect(() => {
    if (!open) return;
    const h = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open]);

  // buka dari tombol lain: window.dispatchEvent(new CustomEvent("open-lead", {detail:"umkm"}))
  useEffect(() => {
    const h = (e) => { setOpen(true); if (AUDIENCES[e.detail]) pick(e.detail); };
    window.addEventListener("open-lead", h);
    return () => window.removeEventListener("open-lead", h);
  });

  function toggle() {
    setOpen((o) => !o);
    openedAt.current = Date.now();
  }
  function pick(k) { setAudience(k); setStep(1); setErrors({}); setServerErr(""); openedAt.current = Date.now(); bodyRef.current?.scrollTo?.(0, 0); }
  function reset() { setAudience(null); setStep(1); setData({}); setErrors({}); setConsent(false); setState("idle"); setServerErr(""); }
  const set = (k, v) => { setData((d) => ({ ...d, [k]: v })); if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined })); };
  const toggleMulti = (k, o) => set(k, (data[k] || []).includes(o) ? data[k].filter((x) => x !== o) : [...(data[k] || []), o]);

  function checkStep() {
    const errs = {};
    for (const f of fields) {
      const v = data[f.key];
      if (f.required && (f.type === "multi" ? !(v || []).length : !String(v || "").trim())) errs[f.key] = f.type === "multi" ? "Pilih minimal satu." : "Wajib diisi.";
      else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) errs[f.key] = "Format email belum benar.";
      else if (f.type === "tel" && v && String(v).replace(/\D/g, "").length < 9) errs[f.key] = "Nomor belum benar.";
    }
    setErrors(errs);
    return !Object.keys(errs).length;
  }
  const lastStep = def ? Math.max(...def.fields.map((f) => f.step)) : 2;

  // Mengirim lead ke server. quiet = dipanggil dari klik WhatsApp (tidak mengubah layar sebelum pindah tab).
  async function submit({ keepalive = false } = {}) {
    let utm = {}, ref = "";
    try { utm = JSON.parse(sessionStorage.getItem("rz_utm") || "{}"); ref = sessionStorage.getItem("rz_ref") || ""; } catch {}
    try {
      const res = await fetch("/api/leads", {
        method: "POST", headers: { "Content-Type": "application/json" }, keepalive,
        body: JSON.stringify({ audience, data, consent, meta: { ...utm, hp, t: Date.now() - openedAt.current, page: pathname, referrer: ref, lang: navigator.language } }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (j.errors) { setErrors(j.errors); const first = def.fields.find((f) => j.errors[f.key]); if (first) setStep(first.step); }
        setServerErr(j.error || "Gagal mengirim. Coba lagi ya."); return false;
      }
      return true;
    } catch { setServerErr("Koneksi bermasalah. Coba lagi ya."); return false; }
  }

  async function next() {
    if (!checkStep()) return;
    if (step < lastStep) { setStep(step + 1); bodyRef.current?.scrollTo?.(0, 0); return; }
    if (!consent) { setErrors({ consent: "Centang persetujuan dulu ya." }); return; }
    setState("sending"); setServerErr("");
    setState((await submit()) ? "done" : "idle");
  }

  // Semua kolom (kedua langkah) terisi + valid + persetujuan dicentang → tombol WhatsApp terbuka
  const filledCount = def ? def.fields.filter((f) => (f.type === "multi" ? (data[f.key] || []).length : String(data[f.key] || "").trim())).length : 0;
  const total = def ? def.fields.length : 0;
  const formatOk = def ? def.fields.every((f) => {
    const v = String(data[f.key] || "");
    if (f.type === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (f.type === "tel") return v.replace(/\D/g, "").length >= 9;
    if (f.type === "url") return /^https?:\/\/\S+\.\S+/i.test(v);
    return true;
  }) : false;
  const allDone = !!def && filledCount === total && formatOk && consent;
  const remaining = total - filledCount + (consent ? 0 : 1);
  const waHref = def ? `https://wa.me/${String(whatsapp || WA_NUMBER).replace(/\D/g, "")}?text=${encodeURIComponent(buildWaMessage(audience, data))}` : "";
  async function onWa() {
    if (state === "done") return;
    // buka WhatsApp lebih dulu (link bawaan), kirim lead di latar belakang
    submit({ keepalive: true }).then((ok) => ok && setState("done"));
  }

  if (hidden) return null;

  return (
    <div className="lead-root" data-lenis-prevent>
      <AnimatePresence>
        {open && (
          <motion.section className="lead-panel" role="dialog" aria-label="Hubungi Rezki"
            initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}>
            <header className="lead-head">
              {audience && state !== "done" ? (
                <button type="button" className="lead-back" onClick={() => (step > 1 ? setStep(step - 1) : reset())} aria-label="Kembali">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m15 18-6-6 6-6" /></svg>
                </button>
              ) : <span className="lead-dot" />}
              <div>
                <b>{state === "done" ? "Terkirim 🎉" : def ? def.label : "Ngobrol dengan Rezki"}</b>
                <small>{state === "done" ? "Terima kasih sudah menghubungi" : def ? `Langkah ${step} dari ${lastStep}` : "Pilih yang paling cocok denganmu"}</small>
              </div>
              <button type="button" className="lead-x" onClick={() => setOpen(false)} aria-label="Tutup">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </header>
            {audience && state !== "done" && <div className="lead-bar"><i style={{ width: `${(step / lastStep) * 100}%` }} /></div>}

            <div className="lead-body" ref={bodyRef}>
              {!audience && (
                <div className="lead-cards">
                  {AUDIENCE_KEYS.map((k, i) => (
                    <motion.button key={k} type="button" className="lead-card" style={{ "--c": AUDIENCES[k].color }}
                      initial={{ opacity: 0, y: 18, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.08 * i + 0.05, type: "spring", stiffness: 300, damping: 22 }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => pick(k)}>
                      <span className="lead-ic"><Ic k={k} /></span>
                      <span className="lead-ct"><b>{AUDIENCES[k].label}</b><small>{AUDIENCES[k].tagline}</small><em>{AUDIENCES[k].desc}</em></span>
                      <svg className="lead-ar" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m9 6 6 6-6 6" /></svg>
                    </motion.button>
                  ))}
                </div>
              )}

              {audience && state !== "done" && (
                <form className="lead-form" noValidate onSubmit={(e) => { e.preventDefault(); next(); }}>
                  <input className="lead-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} name="website" />
                  {fields.map((f) => (
                    <motion.div key={f.key} layout="position" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`lead-f${errors[f.key] ? " err" : ""}${String(Array.isArray(data[f.key]) ? data[f.key].length : data[f.key] || "").length ? " ok" : ""}`}>
                      <label htmlFor={`lf-${f.key}`}>{f.label}{f.required && <i>*</i>}</label>
                      {f.type === "textarea" ? (
                        <textarea id={`lf-${f.key}`} rows={3} value={data[f.key] || ""} placeholder={f.placeholder} maxLength={f.max || 600} onChange={(e) => set(f.key, e.target.value)} />
                      ) : f.type === "select" ? (
                        <div className="lead-chips" role="radiogroup" aria-label={f.label}>
                          {f.options.map((o) => <button type="button" key={o} role="radio" aria-checked={data[f.key] === o} className={data[f.key] === o ? "on" : ""} onClick={() => set(f.key, data[f.key] === o ? "" : o)}>{o}</button>)}
                        </div>
                      ) : f.type === "multi" ? (
                        <div className="lead-chips">
                          {f.options.map((o) => <button type="button" key={o} aria-pressed={(data[f.key] || []).includes(o)} className={(data[f.key] || []).includes(o) ? "on" : ""} onClick={() => toggleMulti(f.key, o)}>{o}</button>)}
                        </div>
                      ) : (
                        <input id={`lf-${f.key}`} type={f.type === "tel" ? "tel" : f.type === "email" ? "email" : f.type === "url" ? "url" : "text"} inputMode={f.type === "tel" ? "tel" : undefined}
                          value={data[f.key] || ""} placeholder={f.placeholder} maxLength={f.max || 200} onChange={(e) => set(f.key, e.target.value)} autoComplete={f.key === "name" ? "name" : f.key === "email" ? "email" : f.type === "tel" ? "tel" : "off"} />
                      )}
                      {errors[f.key] && <p className="lead-e">{errors[f.key]}</p>}
                    </motion.div>
                  ))}
                  {step === lastStep && (
                    <div className={`lead-f${errors.consent ? " err" : ""}`}>
                      <label className="lead-check"><input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setErrors((x) => ({ ...x, consent: undefined })); }} />
                        <span>Saya setuju datanya dipakai untuk menghubungi saya terkait kebutuhan di atas.</span></label>
                      {errors.consent && <p className="lead-e">{errors.consent}</p>}
                    </div>
                  )}
                  {serverErr && <p className="lead-e lead-srv">{serverErr}</p>}
                </form>
              )}

              {state === "done" && (
                <div className="lead-done">
                  <motion.svg width="64" height="64" viewBox="0 0 64 64" fill="none" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 220, damping: 14 }}>
                    <circle cx="32" cy="32" r="30" stroke="url(#lg)" strokeWidth="3" /><path d="m19 33 9 9 17-19" stroke="url(#lg)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    <defs><linearGradient id="lg" x1="0" y1="0" x2="64" y2="64"><stop stopColor="#c04bff" /><stop offset="1" stopColor="#3b82f6" /></linearGradient></defs>
                  </motion.svg>
                  <p>Pesanmu sudah masuk. Biasanya dibalas dalam 1×24 jam kerja.</p>
                  <WaButton href={waHref} />
                  <button type="button" className="lead-link" onClick={() => { reset(); }}>Kirim pesan lain</button>
                </div>
              )}
            </div>

            {audience && state !== "done" && (
              <footer className="lead-foot">
                <AnimatePresence initial={false}>
                  {step === lastStep && (
                    <motion.div key="wa" className="lead-wa-wrap" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                      {allDone ? (
                        <WaButton href={waHref} onClick={onWa} pop />
                      ) : (
                        <div className="lead-wa-lock" aria-live="polite">
                          <span className="lead-ring" style={{ "--p": `${Math.round(((filledCount + (consent ? 1 : 0)) / (total + 1)) * 100)}%` }}><i>{filledCount + (consent ? 1 : 0)}/{total + 1}</i></span>
                          <small>Lengkapi <b>{remaining}</b> isian lagi untuk membuka tombol WhatsApp 🔒</small>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
                <motion.button type="button" className="lead-btn" disabled={state === "sending"} onClick={next} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                  {state === "sending" ? <span className="lead-spin" /> : null}{state === "sending" ? "Mengirim…" : step < lastStep ? "Lanjut" : "Kirim saja tanpa WhatsApp"}
                </motion.button>
              </footer>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button type="button" className={`lead-bubble${open ? " open" : ""}`} onClick={toggle} aria-expanded={open} aria-label={open ? "Tutup form kontak" : "Buka form kontak"}
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }} whileTap={{ scale: 0.92 }}>
        {!open && <span className="lead-pulse" />}
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.svg key="x" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><path d="M6 6l12 12M18 6 6 18" /></motion.svg>
          ) : (
            <motion.svg key="c" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.15 }}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12Z" /><path d="M8.5 11.5h7M8.5 14.5h4" /></motion.svg>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
