"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useT } from "./I18n";

const AUTOPLAY = 5200;
const slideV = {
  enter: (d) => ({ x: d > 0 ? "18%" : "-18%", opacity: 0, scale: 0.96, filter: "blur(6px)" }),
  center: { x: 0, opacity: 1, scale: 1, filter: "blur(0px)" },
  exit: (d) => ({ x: d > 0 ? "-18%" : "18%", opacity: 0, scale: 0.96, filter: "blur(6px)" }),
};

export function PortfolioSlider({ slides = [] }) {
  const T = useT().xp;
  const reduce = useReducedMotion();
  const n = slides.length;
  const [[i, dir], setPage] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const [zoom, setZoom] = useState(false);
  const wrap = useRef(null);
  const go = useCallback((d) => setPage(([c]) => [(c + d + n) % n, d]), [n]);
  const jump = (t) => setPage(([c]) => [t, t > c ? 1 : -1]);

  useEffect(() => {
    if (n < 2 || paused || zoom || reduce) return;
    const t = setTimeout(() => go(1), AUTOPLAY);
    return () => clearTimeout(t);
  }, [i, n, paused, zoom, reduce, go]);
  useEffect(() => {
    if (!zoom) return;
    const h = (e) => { if (e.key === "Escape") setZoom(false); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [zoom, go]);

  if (!n) {
    return (
      <div className="xp-empty" role="note">
        <b>Portfolio slides go here</b>
        <span>Add images in Admin → Experience → Portfolio slides.</span>
      </div>
    );
  }
  const cur = slides[i];
  return (
    <div className="xp-slider" ref={wrap} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      tabIndex={0} aria-roledescription="carousel" aria-label={T.slides}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
      <div className="xp-stage">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.figure key={i} className="xp-slide" custom={dir} variants={slideV} initial="enter" animate="center" exit="exit"
            transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            drag={n > 1 ? "x" : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
            onDragEnd={(_, info) => { if (info.offset.x < -70) go(1); else if (info.offset.x > 70) go(-1); }}>
            <img src={cur.image} alt={cur.title || `Portfolio slide ${i + 1}`} draggable={false} onClick={() => setZoom(true)} />
            <figcaption>
              <span className="xp-cnt">{String(i + 1).padStart(2, "0")} <i>/ {String(n).padStart(2, "0")}</i></span>
              {cur.title && <b>{cur.title}</b>}
              {cur.caption && <small>{cur.caption}</small>}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        {n > 1 && (
          <>
            <button type="button" className="xp-arrow prev" onClick={() => go(-1)} aria-label={T.prev}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg></button>
            <button type="button" className="xp-arrow next" onClick={() => go(1)} aria-label={T.next}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg></button>
          </>
        )}
      </div>
      {n > 1 && (
        <div className="xp-dots" role="tablist" aria-label={T.choose}>
          {slides.map((s, k) => (
            <button key={k} type="button" role="tab" aria-selected={k === i} aria-label={`Slide ${k + 1}`} className={k === i ? "on" : ""} onClick={() => jump(k)}>
              <span>{k === i && !paused && !zoom && !reduce && <motion.i key={`${i}-${paused}`} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: AUTOPLAY / 1000, ease: "linear" }} />}</span>
            </button>
          ))}
        </div>
      )}
      <AnimatePresence>
        {zoom && (
          <motion.div className="xp-zoom" role="dialog" aria-modal="true" aria-label={T.enlarged} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(false)}>
            <motion.img src={cur.image} alt={cur.title || ""} initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} transition={{ type: "spring", stiffness: 220, damping: 26 }} onClick={(e) => e.stopPropagation()} />
            <button type="button" className="xp-zoom-x" onClick={() => setZoom(false)} aria-label={T.close}>✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function VideoSlot({ video }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  if (!video?.src) {
    return (
      <div className="xp-empty video" role="note">
        <span className="xp-play ghost" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
        <b>Your video goes here</b>
        <span>Upload one in Admin → Experience → Video. You can replace it any time.</span>
      </div>
    );
  }
  const start = () => { setPlaying(true); requestAnimationFrame(() => ref.current?.play().catch(() => {})); };
  return (
    <motion.div className={`xp-video${playing ? " on" : ""}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      <video ref={ref} src={video.src} poster={video.poster || undefined} controls={playing} playsInline preload="none" onPause={() => ref.current?.ended && setPlaying(false)} onEnded={() => setPlaying(false)} />
      <AnimatePresence>
        {!playing && (
          <motion.button type="button" className="xp-cover" onClick={start} aria-label={`Play video${video.title ? `: ${video.title}` : ""}`} initial={{ opacity: 1 }} exit={{ opacity: 0 }} whileHover="h">
            <motion.span className="xp-play" variants={{ h: { scale: 1.12 } }} whileTap={{ scale: 0.94 }} transition={{ type: "spring", stiffness: 300, damping: 16 }}>
              <i className="xp-ping" /><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </motion.span>
            {(video.title || video.caption) && <span className="xp-vcap">{video.title && <b>{video.title}</b>}{video.caption && <small>{video.caption}</small>}</span>}
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
