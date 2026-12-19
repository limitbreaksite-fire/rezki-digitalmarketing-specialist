"use client";
// Background halaman About Me: gambar/video bergantian (crossfade), opacity & blur diatur dari Admin → Tampilan.
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export default function AboutBackground({ bg }) {
  const items = bg?.items || [];
  const [i, setI] = useState(0);
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (items.length < 2) return;
    const id = setInterval(() => setI((v) => (v + 1) % items.length), (bg.interval || 8) * 1000);
    return () => clearInterval(id);
  }, [items.length, bg?.interval]);
  useEffect(() => { document.body.classList.toggle("has-am-bg", mounted && items.length > 0); return () => document.body.classList.remove("has-am-bg"); }, [mounted, items.length]);
  if (!mounted || !items.length) return null;
  const it = items[i % items.length];
  return createPortal(
    <div className="am-bg" aria-hidden="true" style={{ opacity: (bg.opacity ?? 30) / 100, filter: bg.blur > 0 ? `blur(${bg.blur}px)` : undefined }}>
      <AnimatePresence>
        <motion.div key={`${i}-${it.src}`} className="am-bg-item" initial={{ opacity: 0, scale: reduce ? 1 : 1.07 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.4 }, scale: { duration: (bg.interval || 8) + 2, ease: "linear" } }}>
          {it.type === "video" ? <video src={it.src} autoPlay muted loop playsInline preload="auto" /> : <img src={it.src} alt="" draggable={false} />}
        </motion.div>
      </AnimatePresence>
    </div>,
    document.body
  );
}
