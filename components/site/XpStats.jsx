"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useInView, useReducedMotion } from "motion/react";

// Angka yang menghitung naik saat masuk layar (GSAP) + kartu statistik dengan efek spotlight.
function Count({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) { ref.current.textContent = `${to}${suffix}`; return; }
    const o = { v: 0 };
    const tw = gsap.to(o, { v: to, duration: 1.6, ease: "power3.out", onUpdate: () => { if (ref.current) ref.current.textContent = `${Math.round(o.v)}${suffix}`; } });
    return () => tw.kill();
  }, [inView, to, suffix, reduce]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function XpStats({ stats = [] }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <ul className="xp-stats">
      {stats.map((s, i) => (
        <li key={s.label} className="xp-stat" onPointerMove={move} data-reveal data-delay={String(i * 0.08)}>
          <b><Count to={s.value} suffix={s.suffix} /></b>
          <span>{s.label}</span>
        </li>
      ))}
    </ul>
  );
}
