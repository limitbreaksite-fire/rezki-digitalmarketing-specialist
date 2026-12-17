"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import Art from "./Art";
import Icon from "./Icon";

// Carousel tak terbatas: kartu yang keluar fade-out dan kartu yang masuk fade-in (tidak dipotong).
// Geser memakai "speed ramp" (lambat → ngebut → lambat). Klik kartu → flip 3D dengan spring.
const DURATION = 1.0;
const EASE = "expo.inOut";

function FlipCard({ p, flipped, onToggle }) {
  const reduce = useReducedMotion();
  const ry = useMotionValue(0);
  const scale = useTransform(ry, [0, 90, 180], [1, 1.07, 1]);
  const shadow = useTransform(ry, [0, 90, 180], ["0px 10px 30px rgba(0,0,0,0)", "0px 34px 70px rgba(0,0,0,0.6)", "0px 10px 30px rgba(0,0,0,0)"]);
  // sisi depan/belakang berganti persis saat kartu tegak lurus (90°) → tidak ada kedipan
  const frontO = useTransform(ry, (v) => (v < 90 ? 1 : 0));
  const backO = useTransform(ry, (v) => (v < 90 ? 0 : 1));
  useEffect(() => {
    const c = animate(ry, flipped ? 180 : 0, reduce ? { duration: 0 } : { type: "spring", stiffness: 60, damping: 15, mass: 1, restDelta: 0.05 });
    return () => c.stop();
  }, [flipped, reduce, ry]);

  return (
    <div className="person" role="button" tabIndex={0} aria-pressed={flipped}
      aria-label={`${p.role}, ${p.sub}. Klik untuk membalik kartu`}
      onClick={onToggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onToggle(); } }}>
      <motion.div className="person-inner" style={{ rotateY: ry, scale, boxShadow: shadow }}>
        <motion.div className="person-face person-front" style={{ opacity: frontO }}>
          <Art variant={p.art} src={p.image || undefined} alt="" className="person-art fill">{!p.image && <span className="person-sil" aria-hidden="true" />}</Art>
          <div className="person-cap"><h3>{p.role}</h3><span>{p.sub}</span></div>
          <span className="person-flip-hint" aria-hidden="true"><Icon name="arrow" size={14} /></span>
        </motion.div>
        <motion.div className="person-face person-back" style={{ opacity: backO }}>
          <div className="person-back-head"><h3>{p.role}</h3><span>{p.sub}</span></div>
          <p className="person-bio">{p.bio}</p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function People({ items, corner = "rounded" }) {
  const [list, setList] = useState(items);
  const [flipped, setFlipped] = useState(null);
  const root = useRef(null);
  const track = useRef(null);
  const busy = useRef(false);
  const pending = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);

  const dur = () => (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0.01 : DURATION);
  const vis = () => parseInt(getComputedStyle(root.current).getPropertyValue("--vis")) || 3;
  const kids = () => [...track.current.children];
  const step = () => {
    const t = track.current;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    return (t.children[0]?.offsetWidth || 0) + gap;
  };
  // kartu terlihat = N pertama; sisanya transparan & tak bisa diklik (tidak ada yang terpotong di tepi)
  const settle = () => {
    const v = vis();
    kids().forEach((k, i) => gsap.set(k, { opacity: i < v ? 1 : 0, scale: 1, pointerEvents: i < v ? "auto" : "none" }));
  };

  useLayoutEffect(() => {
    settle();
    const onResize = () => { if (!busy.current) settle(); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function next() {
    if (busy.current || list.length < 2) return;
    busy.current = true; setFlipped(null);
    const d = dur(), v = vis(), k = kids();
    const leaving = k[0], entering = k[v];
    gsap.set(entering, { pointerEvents: "none" });
    const tl = gsap.timeline({ onComplete: () => { pending.current = "reset"; setList((l) => [...l.slice(1), l[0]]); } });
    tl.to(track.current, { x: -step(), duration: d, ease: EASE }, 0)
      .to(leaving, { opacity: 0, scale: 0.92, duration: d * 0.7, ease: "power2.inOut" }, 0)
      .fromTo(entering, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: d * 0.7, ease: "power2.out" }, d * 0.3);
  }
  function prev() {
    if (busy.current || list.length < 2) return;
    busy.current = true; setFlipped(null);
    pending.current = "prev";
    setList((l) => [l[l.length - 1], ...l.slice(0, -1)]);
  }

  // Setelah urutan berubah, atur posisi sebelum browser menggambar → tanpa kedipan.
  useLayoutEffect(() => {
    const t = track.current;
    if (!t || !pending.current) return;
    if (pending.current === "reset") {
      gsap.set(t, { x: 0 });
      settle();
      busy.current = false;
    } else {
      const d = dur(), v = vis(), k = kids();
      settle();
      const entering = k[0], leaving = k[v];
      gsap.set(t, { x: -step() });
      gsap.set(leaving, { opacity: 1, pointerEvents: "none" });   // kartu yang keluar harus terlihat dulu, lalu fade-out
      gsap.set(entering, { opacity: 0, scale: 0.92, pointerEvents: "none" });
      gsap.timeline({ onComplete: () => { settle(); busy.current = false; } })
        .to(t, { x: 0, duration: d, ease: EASE }, 0)
        .to(leaving, { opacity: 0, scale: 0.92, duration: d * 0.7, ease: "power2.inOut" }, 0)
        .to(entering, { opacity: 1, scale: 1, duration: d * 0.7, ease: "power2.out" }, d * 0.3);
    }
    pending.current = null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list]);

  const onDown = (e) => { drag.current = e.clientX; moved.current = false; };
  const onUp = (e) => {
    if (drag.current == null) return;
    const dx = e.clientX - drag.current; drag.current = null;
    if (Math.abs(dx) > 8) moved.current = true;           // geseran, bukan klik
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  };
  const toggle = (id) => { if (moved.current) { moved.current = false; return; } setFlipped((f) => (f === id ? null : id)); };

  return (
    <div className="people" ref={root} data-corner={corner} data-reveal>
      <button className="people-nav people-prev" onClick={prev} aria-label="Sebelumnya"><Icon name="arrowLeft" size={18} /></button>
      <div className="people-viewport" onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => { drag.current = null; }}>
        <ul className="people-track" ref={track}>
          {list.map((p) => (
            <li key={p.id} className="person-slot">
              <FlipCard p={p} flipped={flipped === p.id} onToggle={() => toggle(p.id)} />
            </li>
          ))}
        </ul>
      </div>
      <button className="people-nav people-next" onClick={next} aria-label="Berikutnya"><Icon name="arrow" size={18} /></button>
    </div>
  );
}
