"use client";
import { useEffect, useRef } from "react";

// Video preview looping tanpa suara. Hanya diputar saat terlihat di layar (hemat baterai & data).
export default function LoopVideo({ src, poster, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} className={className} src={src} poster={poster || undefined} muted loop playsInline preload="metadata" aria-hidden="true" />;
}
