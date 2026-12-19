"use client";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useT } from "./I18n";

// Visual: gambar asli kalau ada, kalau kosong tampil placeholder bergaya (gradasi aksen + grain).
export function SkillVisual({ item, n, large = false }) {
  if (item.src) return <img src={item.src} alt={item.title} loading="lazy" decoding="async" draggable={false} />;
  return (
    <div className={`sk-ph${large ? " lg" : ""}`} role="img" aria-label={item.title}>
      <span className="sk-ph-n">{String(n).padStart(2, "0")}</span>
      <span className="sk-ph-t">{item.tag}</span>
    </div>
  );
}

export function LightboxModal({ items, index, onClose, onNav }) {
  const T = useT();
  const it = items[index];
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") onNav(1); if (e.key === "ArrowLeft") onNav(-1); };
    window.addEventListener("keydown", h);
    const prev = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", h); document.documentElement.style.overflow = prev; };
  }, [onClose, onNav]);
  return (
    <motion.div className="sk-lb" role="dialog" aria-modal="true" aria-label={it.title} data-lenis-prevent
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={onClose}>
      <button type="button" className="sk-lb-x" onClick={onClose} aria-label={T.sk.closeA}>✕</button>
      <button type="button" className="sk-lb-a sk-lb-prev" onClick={(e) => { e.stopPropagation(); onNav(-1); }} aria-label={T.sk.prevA}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg></button>
      <button type="button" className="sk-lb-a sk-lb-next" onClick={(e) => { e.stopPropagation(); onNav(1); }} aria-label={T.sk.nextA}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg></button>
      <AnimatePresence mode="wait" initial={false}>
        <motion.figure key={index} className="sk-lb-fig" onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 18, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.98 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.3}
          onDragEnd={(_, i) => { if (i.offset.x < -80) onNav(1); else if (i.offset.x > 80) onNav(-1); }}>
          <div className="sk-lb-img"><SkillVisual item={it} n={index + 1} large /></div>
          <figcaption>
            <span className="sk-lb-meta"><b>{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</b> · {it.tag}</span>
            <h3>{it.title}</h3>
            {it.caption && <p>{it.caption}</p>}
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </motion.div>
  );
}

export default function GalleryGrid3x4({ items = [] }) {
  const [open, setOpen] = useState(null);
  const nav = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);
  const close = useCallback(() => setOpen(null), []);
  return (
    <>
      <ul className="sk-grid">
        {items.map((it, i) => (
          <motion.li key={i} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}>
            <button type="button" className="sk-thumb" onClick={() => setOpen(i)} aria-label={`Buka: ${it.title}`}>
              <span className="sk-thumb-img"><SkillVisual item={it} n={i + 1} /></span>
              <span className="sk-thumb-ov"><i>{it.tag}</i><b>{it.title}</b></span>
              <span className="sk-thumb-zoom" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg></span>
            </button>
          </motion.li>
        ))}
      </ul>
      <AnimatePresence>{open !== null && <LightboxModal items={items} index={open} onClose={close} onNav={nav} />}</AnimatePresence>
    </>
  );
}
