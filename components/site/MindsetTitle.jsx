"use client";
// Headline Mindset di beranda: kata ber-*highlight* bergradasi + animasi gelombang, kata {word} berganti
// dengan efek slide ke kanan. Teks & kata bisa diubah dari Admin → Tampilan.
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1];

function parse(line) {
  const out = []; const re = /\*([^*]+)\*|\{word\}/gi; let last = 0, m;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push({ t: "txt", v: line.slice(last, m.index) });
    out.push(m[1] ? { t: "hl", v: m[1] } : { t: "rot" });
    last = re.lastIndex;
  }
  if (last < line.length) out.push({ t: "txt", v: line.slice(last) });
  return out;
}

function Chars({ word, hl, offset = 0, total = word.length }) {
  return word.split("").map((c, i) => (
    <span key={i} className={"xp-lt" + (hl ? " grad mw-hl" : "")} style={{ "--i": offset + i, "--n": total }}>{c}</span>
  ));
}

function Words({ text, hl, delay, reduce }) {
  const words = text.split(/\s+/).filter(Boolean);
  const total = words.join("").length;
  let off = 0;
  const lead = /^\s/.test(text) ? " " : "", trail = /\s$/.test(text) ? " " : "";
  return (
    <>
      {lead}
      {words.map((w, k) => {
        const o = off; off += w.length;
        return (
          <span key={k}>
            <span className="mw-w">
              <motion.span className="mw-wi" initial={reduce ? false : { y: "115%", rotate: 4 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.8, ease: EASE, delay: delay + k * 0.06 }}>
                <Chars word={w} hl={hl} offset={o} total={total} />
              </motion.span>
            </span>
            {k < words.length - 1 ? " " : ""}
          </span>
        );
      })}
      {trail}
    </>
  );
}

function Rotator({ words, reduce }) {
  const [k, setK] = useState(0);
  useEffect(() => {
    if (reduce || words.length < 2) return;
    const id = setInterval(() => setK((v) => (v + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length, reduce]);
  const w = words[k] || "";
  return (
    <span className="mw-rot" aria-hidden="true">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={w} className="mw-rot-in" initial={{ x: "-105%", opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: "105%", opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
          <Chars word={w} hl total={w.length} />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function MindsetTitle({ lines = [], words = [], id }) {
  const reduce = useReducedMotion();
  const plain = lines.join(" ").replace(/\*/g, "").replace(/\{word\}/gi, words[0] || "");
  return (
    <h2 id={id} className="mindset-title" aria-label={plain}>
      {lines.map((ln, li) => (
        <span key={li} className={"mindset-line mw-line" + (li > 0 ? " mw-out" : "")} aria-hidden="true">
          {parse(ln).map((tk, ti) => tk.t === "rot" ? <Rotator key={ti} words={words} reduce={reduce} /> : <Words key={ti} text={tk.v} hl={tk.t === "hl"} delay={li * 0.25} reduce={reduce} />)}
        </span>
      ))}
    </h2>
  );
}
