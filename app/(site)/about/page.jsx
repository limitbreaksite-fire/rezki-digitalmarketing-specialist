import CoreStack from "@/components/site/CoreStack";
import XpHeroTitle from "@/components/site/XpHeroTitle";
import Art from "@/components/site/Art";
import Icon from "@/components/site/Icon";
import { getContent } from "@/lib/contentFor";
import { getLocale } from "@/lib/i18n";
import { ui } from "@/lib/dict";
import { getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const [s, locale] = await Promise.all([getSettings(), getLocale()]);
  const id = locale === "id";
  const description = id
    ? `Karya ${s.siteName}: enam disiplin performance marketing — SEO, Google Ads, Meta Ads, media sosial, YouTube, dan Google Analytics — lengkap dengan studi kasus dan cara berpikirnya.`
    : `Work by ${s.siteName}: six performance marketing disciplines — SEO, Google Ads, Meta Ads, social media, YouTube, and Google Analytics — with case studies and the thinking behind them.`;
  return {
    title: id ? "Karya — Core Stack: SEO, Ads, Sosial & Analitik" : "Work — Core Stack: SEO, Ads, Social & Analytics",
    description,
    alternates: { canonical: "/about" },
    openGraph: { title: `${id ? "Karya" : "Work"} — ${s.siteName}`, description, url: "/about", type: "profile" },
  };
}

export default async function AboutPage() {
  const [settings, locale] = await Promise.all([getSettings(), getLocale()]);
  const { ABOUT: A, HOME } = getContent(locale);
  const T = ui(locale);
  return (
    <>
      <section className="about-hero section-dark">
        <div className="about-hero-bg" aria-hidden="true">
          <Art variant="portrait" src={settings.images?.aboutHero} className="fill" />
          <div className="hero-shade" />
        </div>
        <div className="container about-hero-in">
          <span className="kicker accent">{A.hero.kicker}</span>
          <XpHeroTitle lines={A.hero.lines} grad={A.hero.grad} prefix={A.hero.prefix} words={A.hero.words} />
        </div>
      </section>

      <section className="story section-dark" id="core-stack" aria-labelledby="story-title">
        <div className="container">
          <div className="section-head stack">
            <span className="kicker"><b>01</b> <span id="story-title">{HOME.edits.kicker}</span></span>
            <p className="section-sub">{HOME.edits.sub}</p>
          </div>
          <CoreStack settings={settings} locale={locale} />
        </div>
      </section>

      <section className="process section-light">
        <div className="container">
          <div className="section-head stack">
            <span className="kicker dark"><b>02</b> {A.process.kicker}</span>
            <p className="section-sub">{A.process.sub}</p>
          </div>
          <ol className="process-steps" data-stagger="0.12">
            {A.process.steps.map((s) => (
              <li key={s.n}>
                <b className="p-n">{s.n}</b>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <Art variant={s.art} className="process-art fill" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="next section-dark">
        <div className="next-bg" aria-hidden="true"><Art variant="travel" className="fill" /><div className="hero-shade" /></div>
        <div className="container next-in">
          <div>
            <span className="kicker"><b>03</b> {A.next.kicker}</span>
            <h2 className="next-title">
              <span className="mask"><span data-reveal="mask">{A.next.title[0]}</span></span>
              <span className="mask"><span className="grad" data-reveal="mask" data-delay="0.12">{A.next.title[1]}</span></span>
            </h2>
          </div>
          <div className="next-copy">
            <p data-reveal>{A.next.body}</p>
            <div className="next-actions" data-reveal data-delay="0.1">
              <a className="btn btn-accent" href={`mailto:${settings.email}`}>{T.talk} <Icon name="arrow" size={14} /></a>
              <a className="btn btn-outline" href="/experience">{T.viewExp}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
