import Link from "next/link";
import Art from "@/components/site/Art";
import Icon from "@/components/site/Icon";
import LoopVideo from "@/components/site/LoopVideo";
import { getSkills, pad } from "@/lib/skills";
import { ui } from "@/lib/dict";

// Enam kartu Core Stack → /stack/[slug]. Dipakai di halaman Work (/about) dan homepage.
export default function CoreStack({ settings, locale = "en" }) {
  const SKILLS = getSkills(locale);
  const T = ui(locale).sk;
  return (
    <ol className="story-steps" data-corner={settings?.story?.corner === "square" ? "square" : "rounded"}>
      {SKILLS.map((sk, i) => {
        const o = settings?.story?.steps?.[i] || {};
        return (
          <li key={sk.slug} className="story-card" data-reveal data-delay={String(i * 0.07)}>
            <Art variant={sk.art} src={o.image || sk.cardImg} alt="" className="story-art fill">{o.video && <LoopVideo src={o.video} poster={o.image || sk.cardImg} className="story-video" />}</Art>
            <div className="story-fade" aria-hidden="true" />
            <div className="story-body">
              <h3>{sk.title}</h3>
              <p>{sk.tagline}</p>
              <div className="story-foot">
                <span className="story-count">{pad(i + 1)} / {pad(SKILLS.length)}</span>
                <span className="story-pill">{T.viewCase} <Icon name="arrow" size={16} /></span>
              </div>
            </div>
            <Link href={`/stack/${sk.slug}`} className="story-stretch" aria-label={`${sk.title} — ${T.viewCase}`} />
          </li>
        );
      })}
    </ol>
  );
}
