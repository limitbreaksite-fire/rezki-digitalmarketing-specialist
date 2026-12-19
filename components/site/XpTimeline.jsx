"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useT } from "./I18n";

// Timeline interaktif: garis progres mengikuti scroll, node menyala saat dilewati,
// kartu muncul dari sisi, spotlight mengikuti kursor, detail bisa dibuka-tutup.
function Item({ it, i, total, defaultOpen }) {
  const T = useT().xp;
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { margin: "-35% 0px -35% 0px" });
  const [open, setOpen] = useState(defaultOpen);
  const side = i % 2 === 0 ? "l" : "r";
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
    e.currentTarget.style.setProperty("--rx", `${((y / r.height) - 0.5) * -5}deg`);
    e.currentTarget.style.setProperty("--ry", `${((x / r.width) - 0.5) * 6}deg`);
  };
  const leave = (e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };
  return (
    <li ref={ref} className={`xp-item ${side}${seen ? " on" : ""}${it.current ? " now" : ""}${it.image ? " has-img" : ""}`}>
      <div className="xp-node" aria-hidden="true"><i /><b>{String(i + 1).padStart(2, "0")}</b></div>
      <motion.article
        className="xp-card" onPointerMove={move} onPointerLeave={leave}
        initial={reduce ? false : { opacity: 0, x: side === "l" ? -60 : 60, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ type: "spring", stiffness: 90, damping: 18, mass: 0.9 }}
      >
        <div className="xp-card-in">
          {it.image && <img className="xp-sil" src={it.image} alt="" aria-hidden="true" draggable={false} loading="lazy" />}
          <div className="xp-top">
            <span className="xp-period">{it.current && <i className="xp-live" />}{it.period}</span>
            {it.years > 0 && <span className="xp-yrs">{it.years} {it.years > 1 ? T.yrs : T.yr}</span>}
          </div>
          <h3 className="xp-role">{it.role}</h3>
          <p className="xp-co">{it.company}{it.org ? <small> · {it.org}</small> : null}{it.location ? <small className="xp-loc"> — {it.location}</small> : null}</p>
          {it.summary && <p className="xp-sum">{it.summary}</p>}
          {it.metrics?.length > 0 && (
            <ul className="xp-metrics">{it.metrics.map((m) => <li key={m.label}><b>{m.value}</b><span>{m.label}</span></li>)}</ul>
          )}
          {it.tags?.length > 0 && (
            <ul className="xp-tags">{it.tags.map((t, k) => (
              <motion.li key={t} initial={reduce ? false : { opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 + k * 0.05 }} whileHover={{ y: -2, scale: 1.05 }}>{t}</motion.li>
            ))}</ul>
          )}
          {it.highlights?.length > 0 && (
            <>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.ul className="xp-hl" key="hl" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                    {it.highlights.map((h, k) => (
                      <motion.li key={k} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * k + 0.1 }}>{h}</motion.li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
              <button type="button" className="xp-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
                <span>{open ? T.hide : T.view}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? "rotate(180deg)" : "none" }}><path d="m6 9 6 6 6-6" /></svg>
              </button>
            </>
          )}
        </div>
      </motion.article>
    </li>
  );
}

export default function XpTimeline({ items = [] }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  return (
    <div className="xp-timeline" ref={ref}>
      <div className="xp-rail" aria-hidden="true"><motion.span style={{ scaleY }} /></div>
      <ol>{items.map((it, i) => <Item key={it.id || i} it={it} i={i} total={items.length} defaultOpen={i === items.length - 1} />)}</ol>
    </div>
  );
}
