"use client";
// Headline hero Work Experience: huruf per huruf muncul, bereaksi saat di-hover, dan kata terakhir
// ("SHOWS.") berganti otomatis (klik untuk ganti manual). Glow ikut pergerakan kursor.
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useT } from "./I18n";

const EASE = [0.16, 1, 0.3, 1];

function Letters({ text, base = 0, variant, step = 0.035 }) {
  const reduce = useReducedMotion();
  // Per kata dibungkus (tidak boleh putus di tengah kata); spasi biasa memberi titik pindah baris.
  const words = text.split(" ");
  const total = text.replace(/ /g, "").length;
  let idx = 0;
  return words.map((w, wi) => (
    <span key={wi}>
      {w && (
        <span className="xp-wd">
          {w.split("").map((c) => {
            const i = idx++;
            return (
              <motion.span key={i} className="xp-ch" initial={reduce ? false : { y: "118%", rotate: 7 }} animate={{ y: 0, rotate: 0 }}
                exit={reduce ? undefined : { y: "-118%", rotate: -7, transition: { duration: 0.28, ease: "easeIn", delay: i * 0.015 } }}
                transition={{ duration: 0.85, ease: EASE, delay: base + i * step }}>
                <span className={"xp-lt " + (variant || "")} style={{ "--i": i, "--n": total }}>{c}</span>
              </motion.span>
            );
          })}
        </span>
      )}
      {wi < words.length - 1 ? " " : ""}
    </span>
  ));
}

export default function XpHeroTitle({ lines = [], grad = -1, prefix = "", words }) {
  const [k, setK] = useState(0);
  const [started, setStarted] = useState(false);
  const reduce = useReducedMotion();
  const paused = useRef(false);
  const root = useRef(null);
  const T = useT();
  const list = words?.length ? words : [""];

  useEffect(() => {
    if (reduce || list.length < 2) return;
    const id = setInterval(() => { if (!paused.current) { setStarted(true); setK((v) => (v + 1) % list.length); } }, 2800);
    return () => clearInterval(id);
  }, [list.length, reduce]);

  // glow mengikuti kursor di area hero (section terdekat)
  useEffect(() => {
    const hero = root.current?.closest("section");
    if (!hero || reduce) return;
    hero.classList.add("xp-glow");
    const mv = (e) => { const r = hero.getBoundingClientRect(); hero.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`); hero.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`); };
    hero.addEventListener("pointermove", mv);
    return () => hero.removeEventListener("pointermove", mv);
  }, [reduce]);

  const lastBase = 0.05 + lines.length * 0.27;
  return (
    <h1 ref={root} className="xp-title" aria-label={`${lines.join(" ")} ${prefix}${list[0]}`.trim()}>
      {lines.map((l, i) => (
        <span className="xp-ln" key={l} aria-hidden="true"><Letters text={l} base={0.05 + i * 0.27} variant={i === grad ? "grad" : ""} /></span>
      ))}
      <span className="xp-ln outline xp-rot" aria-hidden="true" onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}
        onClick={() => { setStarted(true); setK((v) => (v + 1) % list.length); }} title={T.swap}>
        {prefix && <Letters text={prefix} base={lastBase} />}
        <span className="xp-swap">
          <AnimatePresence mode="wait">
            <motion.span key={list[k]} className="xp-swap-in" exit={{}}>
              <Letters text={list[k]} base={started ? 0 : lastBase + 0.25} step={0.04} />
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
      <span className="xp-dots" aria-hidden="true">{list.map((w, i) => <i key={w} className={i === k ? "on" : ""} />)}</span>
    </h1>
  );
}
