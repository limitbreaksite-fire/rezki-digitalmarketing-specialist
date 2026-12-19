"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import Art from "./Art";
import Icon from "./Icon";
import RotatingWord from "./RotatingWord";
import { useT } from "./I18n";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const INTERVAL = 5600;
const MAX_VIDEO_MS = 16000;

// Video background looping untuk 1 slide. Dimuat hanya setelah slide pertama kali aktif; diputar saat aktif, dijeda saat tidak.
function SlideVideo({ src, poster, active, onMeta }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    if (active) { v.play().catch(() => {}); } else { v.pause(); }
  }, [active]);
  return (
    <video ref={ref} className={`hero-video ${ready ? "is-ready" : ""}`} src={src} poster={poster || undefined} muted loop playsInline preload="auto" aria-hidden="true"
      onLoadedMetadata={(e) => onMeta?.(e.currentTarget.duration)} onPlaying={() => setReady(true)} />
  );
}

const SET = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } }, leave: { transition: { staggerChildren: 0.05 } } };
const LINE = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] } },
  leave: { y: "-115%", transition: { duration: 0.5, ease: [0.7, 0, 0.84, 0] } },
};

export default function Hero({ slides, headlines, sub, meta }) {
  const T = useT();
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(() => new Set([0]));          // slide yang pernah aktif (video dimuat lazy)
  const [durs, setDurs] = useState({});                          // durasi video per slide
  const [noVideo, setNoVideo] = useState(false);
  useEffect(() => {
    const save = navigator.connection?.saveData;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (save || reduce) setNoVideo(true);
  }, []);
  useEffect(() => { setSeen((s) => (s.has(active) ? s : new Set(s).add(active))); }, [active]);
  // slide ber-video bertahan sepanjang durasi videonya (maks ±16 dtk), slide biasa 5,6 dtk
  const slideMs = (i) => {
    const d = slides[i]?.video && durs[slides[i].id];
    return d ? Math.min(Math.max(d * 1000, INTERVAL), MAX_VIDEO_MS) : INTERVAL;
  };
  const ms = slideMs(active);
  const hi = active % headlines.length;
  const hl = headlines[hi];
  const words = hl.words || [];
  const outlineFrom = hl.outlineFrom ?? Math.max(1, hl.lines.length - 2);

  // auto-advance
  useEffect(() => {
    if (paused || slides.length < 2) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % slides.length), ms);
    return () => clearTimeout(t);
  }, [active, paused, slides.length, ms]);

  // intro + parallax
  useGSAP(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { gsap.set(".hero-line, .hero-fade", { clearProps: "all" }); return; }
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.fromTo(".hero-line", { yPercent: 115 }, { yPercent: 0, duration: 1.2, stagger: 0.09, delay: 0.15 })
      .fromTo(".hero-fade", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, "-=0.7")
      .fromTo(".hero-index li", { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, "-=0.9");
    gsap.to(".hero-bg", { yPercent: 14, scale: 1.06, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-copy", { yPercent: -12, opacity: 0.2, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 20%", scrub: true } });
  }, { scope: root });

  return (
    <section className="hero" ref={root} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel" aria-label={T.hero.carousel}>
      <div className="hero-bg" aria-hidden="true">
        {slides.map((s, i) => (
          <div key={s.id} className={`hero-slide ${i === active ? "is-active" : ""}`}>
            <Art variant={s.art} src={s.thumbnail} className="fill" />
            {s.video && !noVideo && seen.has(i) && <SlideVideo src={s.video} poster={s.thumbnail} active={i === active} onMeta={(d) => setDurs((x) => ({ ...x, [s.id]: d }))} />}
          </div>
        ))}
        <div className="hero-shade" />
      </div>

      <div className="container hero-in">
        <div className="hero-copy">
          <h1 className="hero-title" aria-label={hl.lines.map((l) => l.replace("{word}", words[0] || "")).join(" ")}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={hi} className="hl-set" variants={SET} initial="hidden" animate="show" exit="leave" aria-hidden="true">
                {hl.lines.map((l, i) => {
                  const [pre, post] = l.includes("{word}") && words.length ? l.split("{word}") : [l.replace("{word}", words[0] || ""), null];
                  return (
                    <span className="mask" key={i}>
                      <span className={`hero-line ${i >= outlineFrom ? "outline" : ""}`}>
                        <motion.span className="hl-in" variants={LINE}>
                          {pre}{post !== null && <><RotatingWord words={words} />{post}</>}
                        </motion.span>
                      </span>
                    </span>
                  );
                })}
              </motion.span>
            </AnimatePresence>
          </h1>
          <p className="hero-sub hero-fade">{sub}</p>
          <div className="hero-fade">
            <a href="#selected-edits" className="btn btn-outline" onClick={(e) => { e.preventDefault(); window.__lenis ? window.__lenis.scrollTo("#selected-edits", { offset: -20 }) : document.getElementById("selected-edits")?.scrollIntoView({ behavior: "smooth" }); }}>
              {T.hero.explore} <Icon name="arrowDown" size={14} />
            </a>
          </div>
        </div>

        <ol className="hero-index" aria-label={T.hero.pick}>
          {slides.map((s, i) => (
            <li key={s.id}>
              <button type="button" className={i === active ? "is-active" : ""} onClick={() => setActive(i)} aria-current={i === active}>
                <span className="hi-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="hi-l">{s.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="hero-thumbs container" aria-hidden="true">
        {slides.map((s, i) => (
          <button key={s.id} type="button" tabIndex={-1} className={i === active ? "is-active" : ""} onClick={() => setActive(i)}>
            <Art variant={s.art} src={s.thumbnail} className="fill" />
            <span>{String(i + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>

      <div className="hero-progress" aria-hidden="true">
        <motion.span key={`${active}-${paused}-${ms}`} initial={{ scaleX: 0 }} animate={{ scaleX: paused ? 0 : 1 }} transition={{ duration: paused ? 0 : ms / 1000, ease: "linear" }} />
      </div>
      <div className="hero-scroll" aria-hidden="true"><Icon name="arrowDown" size={18} /></div>
    </section>
  );
}
