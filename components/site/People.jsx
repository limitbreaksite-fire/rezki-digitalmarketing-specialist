"use client";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import Art from "./Art";
import Icon from "./Icon";

// Carousel tak terbatas: 3 kartu terlihat, sisanya tersembunyi. Panah menggeser dengan "speed ramp"
// (lambat → ngebut → lambat), urutan kartu diputar sehingga tidak pernah berhenti di ujung.
// Klik kartu → flip horizontal ke sisi belakang (nama, jabatan, bio).
const DURATION = 0.95;
const EASE = "expo.inOut";

export default function People({ items, corner = "rounded" }) {
  const [list, setList] = useState(items);
  const [flipped, setFlipped] = useState(null);
  const track = useRef(null);
  const busy = useRef(false);
  const pending = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);

  const dur = () => (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0.01 : DURATION);
  const step = () => {
    const t = track.current;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    return (t.children[0]?.offsetWidth || 0) + gap;
  };

  function next() {
    if (busy.current || list.length < 2) return;
    busy.current = true; setFlipped(null);
    gsap.to(track.current, {
      x: -step(), duration: dur(), ease: EASE,
      onComplete: () => { pending.current = "reset"; setList((l) => [...l.slice(1), l[0]]); },
    });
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
      busy.current = false;
    } else {
      gsap.set(t, { x: -step() });
      gsap.to(t, { x: 0, duration: dur(), ease: EASE, onComplete: () => { busy.current = false; } });
    }
    pending.current = null;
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
    <div className="people" data-corner={corner} data-reveal>
      <button className="people-nav people-prev" onClick={prev} aria-label="Sebelumnya"><Icon name="arrowLeft" size={18} /></button>
      <div className="people-viewport" onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => { drag.current = null; }}>
        <ul className="people-track" ref={track}>
          {list.map((p) => (
            <li key={p.id} className="person-slot">
              <div className={`person ${flipped === p.id ? "is-flipped" : ""}`} role="button" tabIndex={0} aria-pressed={flipped === p.id}
                aria-label={`${p.role}, ${p.sub}. Klik untuk membalik kartu`}
                onClick={() => toggle(p.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(p.id); } }}>
                <div className="person-inner">
                  <div className="person-face person-front">
                    <Art variant={p.art} src={p.image || undefined} alt="" className="person-art fill">{!p.image && <span className="person-sil" aria-hidden="true" />}</Art>
                    <div className="person-cap"><h3>{p.role}</h3><span>{p.sub}</span></div>
                    <span className="person-flip-hint" aria-hidden="true"><Icon name="arrow" size={14} /></span>
                  </div>
                  <div className="person-face person-back">
                    <div className="person-back-head"><h3>{p.role}</h3><span>{p.sub}</span></div>
                    <p className="person-bio">{p.bio}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <button className="people-nav people-next" onClick={next} aria-label="Berikutnya"><Icon name="arrow" size={18} /></button>
    </div>
  );
}
