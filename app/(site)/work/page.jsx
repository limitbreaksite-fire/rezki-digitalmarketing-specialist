import XpHeroTitle from "@/components/site/XpHeroTitle";
import Icon from "@/components/site/Icon";
import WorkGrid from "@/components/site/WorkGrid";
import { getSettings, listProjects } from "@/lib/db";
import { SOCIAL_FALLBACK, socialHandle } from "@/lib/aboutMe";
import AboutBackground from "@/components/site/AboutBackground";
import { resolveAboutBg } from "@/lib/appearance";
import { getContent } from "@/lib/contentFor";
import { getLocale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const [s, locale] = await Promise.all([getSettings(), getLocale()]);
  const id = locale === "id";
  const description = id
    ? `Kenali ${s.authorName || s.siteName}: minat, hobi, dan passion di balik pekerjaan performance marketing dan SEO — plus akun sosial media untuk terhubung.`
    : `Get to know ${s.authorName || s.siteName}: the interests, hobbies, and passion behind the performance marketing and SEO work — plus social accounts to connect.`;
  return {
    title: id ? "Tentang Saya — Minat, Hobi & Passion" : "About Me — Interests, Hobbies & Passion",
    description,
    alternates: { canonical: "/work" },
    openGraph: { title: `${id ? "Tentang Saya" : "About Me"} — ${s.siteName}`, description, url: "/work", type: "profile" },
  };
}

export default async function AboutMePage() {
  const [settings, projects, locale] = await Promise.all([getSettings(), listProjects({ status: "published" }), getLocale()]);
  const M = getContent(locale).ABOUT_ME;
  const social = settings.social || {};
  const jsonLd = {
    "@context": "https://schema.org", "@type": "ProfilePage", name: "About Me", url: `${settings.siteUrl}/work`,
    mainEntity: { "@type": "Person", name: settings.authorName || settings.siteName, sameAs: Object.values(social).filter(Boolean) },
  };
  return (
    <div className="am-page">
      <AboutBackground bg={resolveAboutBg(settings.aboutBg)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-top section-dark am-hero">
        <div className="container">
          <span className="kicker accent">{M.kicker}</span>
          <XpHeroTitle lines={M.headline.lines} grad={M.headline.grad} prefix={M.headline.prefix} words={M.headline.words} />
          <p className="section-sub am-sub" data-reveal>{M.sub}</p>
        </div>
      </section>

      <section className="section-dark am-sec" aria-labelledby="am-int">
        <div className="container">
          <div className="section-head stack">
            <span className="kicker accent">01</span>
            <h2 className="page-title am-h" id="am-int" data-reveal>{M.interest.kicker}</h2>
            <p className="section-sub">{M.interest.sub}</p>
          </div>
          <ul className="am-int">
            {M.interest.items.map((it, i) => (
              <li key={it.n} data-reveal data-delay={String(i * 0.06)}>
                <b>{it.n}</b><h3>{it.title}</h3><p>{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-dark am-sec" aria-labelledby="am-hob">
        <div className="container">
          <div className="section-head stack">
            <span className="kicker accent">02</span>
            <h2 className="page-title am-h" id="am-hob" data-reveal>{M.hobbies.kicker}</h2>
            <p className="section-sub">{M.hobbies.sub}</p>
          </div>
          <WorkGrid projects={projects.filter((p) => !p.isPersona)} />
          <div className="am-subhead" data-reveal><h2 className="page-title am-h am-h-sm" data-reveal>{M.hobbies.followKicker}</h2><p>{M.hobbies.followSub}</p></div>
          <div className="am-soc-grid">
            {M.hobbies.socials.map((s, i) => {
              const url = social[s.key] || SOCIAL_FALLBACK[s.key] || "";
              const inner = (
                <>
                  <span className="am-soc-top"><span className="am-soc-ico"><Icon name={s.key} size={40} /></span>{url && <span className="am-soc-go" aria-hidden="true"><Icon name="arrow" size={18} /></span>}</span>
                  <span className="am-soc-bot">
                    <h3>{s.name}</h3>
                    <em>{url ? socialHandle(url) : M.soon}</em>
                    <p>{s.text}</p>
                  </span>
                </>
              );
              return url
                ? <a key={s.key} href={url} target="_blank" rel="noopener noreferrer" className={`am-soc am-${s.key}`} data-reveal data-delay={String(i * 0.1)} aria-label={`${s.name} — ${socialHandle(url)}`}>{inner}</a>
                : <div key={s.key} className={`am-soc am-${s.key} off`} data-reveal data-delay={String(i * 0.1)}>{inner}</div>;
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
