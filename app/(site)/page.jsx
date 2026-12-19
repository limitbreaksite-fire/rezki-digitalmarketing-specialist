import Link from "next/link";
import Hero from "@/components/site/Hero";
import Art from "@/components/site/Art";
import Icon from "@/components/site/Icon";
import CoreStack from "@/components/site/CoreStack";
import PlayCard from "@/components/site/PlayCard";
import MindsetTitle from "@/components/site/MindsetTitle";
import { resolveMindset } from "@/lib/appearance";
import { getContent } from "@/lib/contentFor";
import { getLocale } from "@/lib/i18n";
import { ui } from "@/lib/dict";
import { getSettings, listProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const [s, locale] = await Promise.all([getSettings(), getLocale()]);
  const id = locale === "id";
  const description = id
    ? "Rezz adalah spesialis digital marketing di Indonesia — performance marketing, SEO, dan media sosial yang mengubah data jadi pertumbuhan. Terbuka untuk peluang."
    : s.defaultMetaDescription;
  return {
    title: { absolute: `${s.siteName} — ${id ? "Spesialis Performance Marketing, SEO & Digital Marketing" : "Performance Marketing, SEO & Digital Marketing Specialist"}` },
    description,
    alternates: { canonical: "/" },
    openGraph: { title: `${s.siteName} — ${s.tagline}`, description, url: "/", images: [{ url: s.images?.ogImage || s.defaultOgImage }] },
  };
}

export default async function HomePage() {
  const [settings, projects, locale] = await Promise.all([getSettings(), listProjects({ status: "published" }), getLocale()]);
  const { HOME } = getContent(locale);
  const T = ui(locale);
  const H = HOME;
  const mindset = resolveMindset(settings.mindset, locale);
  const featured = projects.filter((p) => !p.isPersona && p.featuredOnHome !== false);
  const persona = projects.find((p) => p.isPersona);
  const slides = [featured[0], featured[1], featured[2], featured[4] || featured[3]].filter(Boolean).map((p, i) => ({ id: p.id, label: H.hero.slideLabels?.[i] || (p.category || p.title).toUpperCase(), art: p.art, thumbnail: p.thumbnail, video: p.heroVideo || "" }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${settings.siteUrl}/#website`, url: settings.siteUrl, name: settings.siteName, inLanguage: settings.language },
      {
        "@type": "Person", "@id": `${settings.siteUrl}/#person`, name: settings.authorName, jobTitle: "Digital Marketing Specialist (Performance Marketing & SEO)",
        url: settings.siteUrl, image: `${settings.siteUrl}/brand/logo-mark-black.png`, email: settings.email,
        address: { "@type": "PostalAddress", addressCountry: "ID" },
        sameAs: Object.values(settings.social || {}).filter(Boolean),
      },
    ],
  };

  // Headline per slide: pakai isi dari admin bila ada baris yang valid, kalau tidak pakai bawaan.
  const headlines = H.hero.headlines.map((d, i) => {
    const o = settings.heroHeadlines?.[i];
    return o && o.lines?.length ? { lines: o.lines, words: o.words?.length ? o.words : d.words } : d;
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero slides={slides.length ? slides : [{ id: "x", label: "ENTERTAINMENT", art: "neon" }]} headlines={headlines} sub={H.hero.sub} meta={H.hero.meta} />

      {/* 01 — About the marketer */}
      <section className="intro section-dark" id="about-marketer">
        <div className="container intro-in">
          <div className="intro-photo" data-reveal="scale">
            <span className="kicker"><b>01</b> {H.intro.kicker}</span>
            <Art variant="portrait" src={settings.images?.heroPortrait} alt={settings.images?.heroPortrait ? `Portrait ${settings.authorName}` : ""} className="fill portrait" />
          </div>
          <div className="intro-main">
            <h2 className="intro-title">
              <span className="mask"><span data-reveal="mask">{H.intro.title[0]}<span className="grad">{H.intro.title[1]}</span></span></span>
            </h2>
            <p className="intro-roles" data-reveal>{H.intro.roles.map((r) => <span key={r}>{r}</span>)}</p>
            <p className="intro-body" data-reveal data-delay="0.1">{H.intro.body}</p>
            <p className="signature" aria-hidden="true">{settings.siteName}</p>
            <ul className="intro-meta">
              <li><Icon name="pin" size={16} /> {T.footer.based} {settings.location}</li>
              <li><Icon name="remote" size={16} /> {T.footer.open}</li>
            </ul>
          </div>
          <aside className="intro-quote" data-reveal="right">
            <h3>{H.intro.quoteTitle}</h3>
            <p>{H.intro.quote}</p>
            <Link href="/work" className="btn btn-outline btn-sm">{T.moreAbout} <Icon name="arrow" size={14} /></Link>
          </aside>
        </div>
      </section>

      {/* 02 — Marketing mindset */}
      <section className="mindset section-dark" aria-labelledby="mindset-title">
        <div className="container">
          <span className="kicker"><b>02</b> {H.mindset.kicker}</span>
          <MindsetTitle id="mindset-title" lines={mindset.lines} words={mindset.words} />
          <ul className="mindset-items" data-stagger="0.08">
            {H.mindset.items.map((it) => (
              <li key={it.label}><Icon name={it.icon} size={26} /><div><b>{it.label}</b><span>{it.text}</span></div></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 — Core stack */}
      <section className="edits section-light" id="selected-edits">
        <div className="container">
          <div className="section-head">
            <div><span className="kicker dark"><b>03</b> {H.edits.kicker}</span><p className="section-sub">{H.edits.sub}</p></div>
            <Link href="/about" className="btn btn-outline-dark btn-sm">{T.viewAll} <Icon name="arrow" size={14} /></Link>
          </div>
          <CoreStack settings={settings} locale={locale} />
          <div className="language" data-reveal>
            <span>{H.edits.languageLabel}</span>
            <p>{H.edits.languageSub}</p>
            <ul>{H.edits.language.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* 04 — For your brand (general) */}
      <section className="persona section-light alt" id="for-your-brand">
        <div className="container persona-in">
          <div className="persona-copy">
            <span className="kicker dark"><b>04</b> {H.persona.kicker}</span>
            <h2 className="persona-title" data-reveal>{H.persona.title}</h2>
            <p className="persona-lead" data-reveal data-delay="0.1">{H.persona.lead}</p>
            <p className="persona-tags">{H.persona.tags}</p>
            <blockquote className="persona-quote">{H.persona.quote.map((q) => <span key={q}>{q}</span>)}</blockquote>
            <PlayCard video={persona?.videoUrl} title="Intro — For Your Brand" className="btn btn-dark">{H.persona.watch} <Icon name="arrow" size={14} /></PlayCard>
          </div>
          <PlayCard video={persona?.videoUrl} title="Intro — For Your Brand" className="persona-media" as="div">
            <Art variant="persona" src={persona?.thumbnail} video={persona?.videoUrl} className="fill" />
            <span className="persona-play"><Icon name="play" size={28} /></span>
          </PlayCard>
        </div>
      </section>

      {/* Why work with me */}
      <section className="why section-dark">
        <div className="container why-in">
          <div>
            <h2 className="why-title" data-reveal>{H.persona.why}</h2>
            <p className="section-sub" data-reveal data-delay="0.1">{H.persona.whySub}</p>
            <ul className="why-items" data-stagger="0.08">
              {H.persona.whyItems.map((it) => <li key={it.label}><Icon name={it.icon} size={24} /><div><b>{it.label}</b><span>{it.text}</span></div></li>)}
            </ul>
          </div>
          <div className="why-cta">
            <p data-reveal>{H.persona.whyBody}</p>
            <h2 className="cta-big" data-reveal data-delay="0.1">{H.persona.cta}</h2>
            <a className="btn btn-accent" href={`mailto:${settings.email}`}>LET’S TALK <Icon name="arrow" size={14} /></a>
          </div>
        </div>
      </section>
    </>
  );
}
