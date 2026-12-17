"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const EASE = [0.76, 0, 0.24, 1];

// Satu kata yang berganti terus (loop tak terbatas). Hover = jeda, klik/ketuk/Enter = kata berikutnya.
// Lebar wadah ikut menyesuaikan kata baru secara halus, jadi teks di sebelahnya tidak "loncat".
export default function RotatingWord({ words, interval = 2600 }) {
  const list = words.filter(Boolean);
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [w, setW] = useState(null);
  const ghost = useRef(null);

  const next = useCallback(() => setI((n) => (n + 1) % list.length), [list.length]);

  // auto-loop; setiap perubahan (termasuk klik) mengulang timer
  useEffect(() => {
    if (hold || reduce || list.length < 2) return;
    const t = setTimeout(next, interval);
    return () => clearTimeout(t);
  }, [i, hold, reduce, interval, next, list.length]);

  // ukur lebar kata aktif (juga setelah font termuat & saat resize)
  const measure = useCallback(() => {
    const el = ghost.current?.children[i];
    if (el) setW(el.getBoundingClientRect().width);
  }, [i]);
  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  if (!list.length) return null;
  return (
    <span className="rw-root">
      <motion.span
        className="rw" role="button" tabIndex={0} aria-label={`${list[i]} — klik untuk kata berikutnya`}
        animate={{ width: w ?? "auto" }} transition={{ duration: reduce ? 0 : 0.75, ease: EASE }}
        onClick={next} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } }}
        onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={list[i]} className="rw-word" aria-hidden="true"
            initial={reduce ? false : { y: "105%", opacity: 0, filter: "blur(10px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={reduce ? { opacity: 0 } : { y: "-105%", opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: reduce ? 0 : 0.75, ease: EASE }}>
            {list[i]}
          </motion.span>
        </AnimatePresence>
      </motion.span>
      {/* pengukur lebar (tak terlihat) */}
      <span className="rw-ghost" ref={ghost} aria-hidden="true">{list.map((x) => <span key={x}>{x}</span>)}</span>
    </span>
  );
}
