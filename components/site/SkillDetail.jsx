import Link from "next/link";
import SkillHeroText from "@/components/site/SkillHeroText";
import GalleryGrid3x4 from "@/components/site/SkillGallery";
import { neighbors, pad } from "@/lib/skills";
import { ui } from "@/lib/dict";

export function EditorialMindsetSection({ skill, T }) {
  const e = skill.editorial;
  return (
    <section className="sk-ed" aria-labelledby="sk-ed-h">
      <div className="sk-read">
        <span className="sk-eyebrow" data-reveal>{T.mindset}</span>
        <h2 id="sk-ed-h" className="sk-ed-title" data-reveal>{e.headline}</h2>
        <blockquote className="sk-quote" data-reveal><p>{e.quote}</p></blockquote>
        <div className="sk-block" data-reveal><h3><i>01</i> {T.trap}</h3><p>{e.trap}</p></div>
        <div className="sk-block" data-reveal><h3><i>02</i> {T.right}</h3><p>{e.mindset}</p></div>
        <div className="sk-block" data-reveal>
          <h3><i>03</i> {T.framework}</h3>
          <ol className="sk-steps">{e.framework.map((f, k) => <li key={k}><b>{pad(k + 1)}</b><span>{f}</span></li>)}</ol>
        </div>
        <div className="sk-block" data-reveal>
          <h3><i>04</i> {T.tools}</h3>
          <ul className="sk-tools">{e.tools.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export default function SkillDetailPage({ skill, locale = "en" }) {
  const T = ui(locale).sk;
  const { index, prev, next, total } = neighbors(skill.slug, locale);
  const slot = `${pad(index + 1)} / ${pad(total)}`;
  return (
    <div className="sk-page" style={{ "--c1": skill.accent[0], "--c2": skill.accent[1] }}>
      <div className="sk-bar">
        <div className="container sk-bar-in">
          <Link href="/about#core-stack" className="sk-back"><span aria-hidden="true">←</span> {T.back}</Link>
          <span className="sk-bar-r"><b>{slot}</b><i>{skill.title}</i></span>
        </div>
      </div>

      <header className="sk-hero">
        <div className="sk-glow" aria-hidden="true" /><div className="sk-grain" aria-hidden="true" />
        <div className="container">
          <SkillHeroText slot={slot} discipline={skill.discipline} title={skill.title} tagline={skill.tagline} pills={skill.pills} words={skill.editorial.tools} />
        </div>
      </header>

      <section className="sk-gal container" aria-labelledby="sk-gal-h">
        <div className="sk-sechead"><span className="sk-eyebrow" id="sk-gal-h">{T.showcase}</span><span className="sk-count">{String(skill.gallery.length).padStart(2, "0")} {T.items}</span></div>
        <GalleryGrid3x4 items={skill.gallery} />
      </section>

      <EditorialMindsetSection skill={skill} T={T} />

      <nav className="sk-foot container" aria-label={T.more}>
        <Link href={`/stack/${prev.slug}`} className="sk-fn sk-fn-prev" style={{ "--c1": prev.accent[0], "--c2": prev.accent[1] }}>
          <small>{T.prev} · {pad(prev.n)}</small><b>{prev.title}</b>
        </Link>
        <Link href={`/stack/${next.slug}`} className="sk-fn sk-fn-next" style={{ "--c1": next.accent[0], "--c2": next.accent[1] }}>
          <small>{T.next} · {pad(next.n)} →</small><b>{next.title}</b>
        </Link>
      </nav>
    </div>
  );
}
