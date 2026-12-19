"use client";
// Teks hero halaman skill yang hidup: judul per huruf (muncul + gelombang warna terus-menerus),
// eyebrow "scramble", tagline diketik, ticker kata berganti, dan pill yang melayang.
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useT } from "./I18n";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>+—";
const EASE = [0.16, 1, 0.3, 1];

function Scramble({ text, className }) {
  const [out, setOut] = useState(text);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    let f = 0; const total = 26;
    const id = setInterval(() => {
      f++;
      const settled = Math.floor((f / total) * text.length);
      setOut(text.split("").map((c, i) => (i < settled || c === " " || c === "/" || c === "—" ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""));
      if (f >= total) { clearInterval(id); setOut(text); }
    }, 38);
    return () => clearInterval(id);
  }, [text, reduce]);
  return <span className={className} aria-label={text}><span aria-hidden="true">{out}</span></span>;
}

function Typewriter({ text, delay = 0.7 }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce) return;
    let i = 0, iv;
    const t = setTimeout(() => { iv = setInterval(() => { i++; setN(i); if (i >= text.length) clearInterval(iv); }, 38); }, delay * 1000);
    return () => { clearTimeout(t); clearInterval(iv); };
  }, [text, delay, reduce]);
  return (
    <span aria-label={text}>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      <i className={"sk-caret" + (n >= text.length ? " idle" : "")} aria-hidden="true" />
    </span>
  );
}

function Ticker({ words }) {
  const T = useT();
  const [k, setK] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || words.length < 2) return;
    const id = setInterval(() => setK((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words, reduce]);
  return (
    <div className="sk-ticker" aria-hidden="true">
      <span className="sk-ticker-l">{T.sk?.usingNow}</span>
      <span className="sk-ticker-w">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.b key={words[k]} initial={{ y: "110%", opacity: 0, filter: "blur(6px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-110%", opacity: 0, filter: "blur(6px)" }} transition={{ duration: 0.55, ease: EASE }}>{words[k]}</motion.b>
        </AnimatePresence>
      </span>
    </div>
  );
}

export default function SkillHeroText({ slot, discipline, title, tagline, pills, words = [] }) {
  const reduce = useReducedMotion();
  const wordsOfTitle = useMemo(() => title.split(" "), [title]);
  let idx = 0;
  return (
    <>
      <Scramble className="sk-eyebrow" text={`${slot} — ${discipline}`} />
      <h1 className="sk-title" aria-label={title}>
        {wordsOfTitle.map((w, wi) => (
          <span className="sk-word" key={wi} aria-hidden="true">
            {w.split("").map((c) => {
              const i = idx++;
              return (
                <motion.span key={i} className="sk-ch" initial={reduce ? false : { y: "115%", rotate: 6 }} animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.05 + i * 0.035 }}>
                  <span className="sk-wv" style={{ "--i": i }}>{c}</span>
                </motion.span>
              );
            })}
            {wi < wordsOfTitle.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </h1>
      <p className="sk-tag"><em><Typewriter text={tagline} /></em></p>
      {words.length > 0 && <Ticker words={words} />}
      <ul className="sk-pills">
        {pills.map((p, i) => (
          <motion.li key={p} initial={reduce ? false : { opacity: 0, y: 18, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1.1 + i * 0.12 }}>
            <span className="sk-float" style={{ "--d": `${i * 0.6}s` }}>{p}</span>
          </motion.li>
        ))}
      </ul>
    </>
  );
}
