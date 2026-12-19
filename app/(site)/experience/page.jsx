import XpHeroTitle from "@/components/site/XpHeroTitle";
import XpStats from "@/components/site/XpStats";
import XpTimeline from "@/components/site/XpTimeline";
import { PortfolioSlider, VideoSlot } from "@/components/site/XpGallery";
import XpCta from "@/components/site/XpCta";
import { getSettings } from "@/lib/db";
import { resolveExperience } from "@/lib/experience";
import { getLocale } from "@/lib/i18n";
import { ui } from "@/lib/dict";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const [s, locale] = await Promise.all([getSettings(), getLocale()]);
  const id = locale === "id";
  const description = id
    ? `Pengalaman kerja ${s.authorName || s.siteName}: performance marketing, SEO, dan social media — dari klinik kecantikan hingga brand teknologi jaringan.`
    : `Work experience of ${s.authorName || s.siteName}: performance marketing, SEO, and social media — from a beauty clinic to a networking technology brand.`;
  return {
    title: id ? "Pengalaman Kerja — Performance Marketing & SEO" : "Work Experience — Performance Marketing & SEO",
    description,
    alternates: { canonical: "/experience" },
    openGraph: { title: `${id ? "Pengalaman Kerja" : "Work Experience"} — ${s.siteName}`, description, url: "/experience", type: "profile" },
  };
}

export default async function ExperiencePage() {
  const [settings, locale] = await Promise.all([getSettings(), getLocale()]);
  const T = ui(locale);
  const X = resolveExperience(settings.experience, locale);
  const totalYears = X.items.reduce((a, b) => a + (Number(b.years) || 0), 0);
  const stats = [
    { value: totalYears, suffix: "+", label: T.xp.years },
    { value: X.items.length, suffix: "", label: T.xp.roles },
    { value: 3, suffix: "", label: T.xp.disciplines },
  ];
  const ld = {
    "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: {
      "@type": "Person", name: settings.authorName || settings.siteName,
      hasOccupation: X.items.map((it) => ({ "@type": "Occupation", name: it.role, description: it.summary })),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="xp-hero section-dark">
        <div className="xp-hero-glow" aria-hidden="true" />
        <div className="container">
          <span className="kicker accent">{X.kicker}</span>
          <XpHeroTitle lines={[X.title[0], X.title[1]]} grad={1} prefix={X.title[2].split(" ")[0] + " "} words={X.rotate} />
          <p className="xp-intro" data-reveal>{X.intro}</p>
          <XpStats stats={stats} />
        </div>
      </section>

      <section className="xp-tl-sec section-dark" aria-labelledby="xp-tl-h">
        <div className="container">
          <div className="section-head stack">
            <span className="kicker"><b>01</b> <span id="xp-tl-h">{T.xp.timeline}</span></span>
          </div>
          <XpTimeline items={X.items} />
        </div>
      </section>

      <section className="xp-folio section-dark" aria-labelledby="xp-pf-h">
        <div className="container">
          <div className="section-head stack">
            <span className="kicker"><b>02</b> <span id="xp-pf-h">{X.galleryTitle}</span></span>
            <p className="section-sub">{T.xp.folioSub}</p>
          </div>
          <PortfolioSlider slides={X.gallery} />
        </div>
      </section>

      <section className="xp-vid section-dark" aria-labelledby="xp-v-h">
        <div className="container">
          <div className="section-head stack">
            <span className="kicker"><b>03</b> <span id="xp-v-h">{X.videoTitle}</span></span>
          </div>
          <VideoSlot video={X.video} />
        </div>
      </section>

      <section className="xp-cta section-dark">
        <div className="container xp-cta-in" data-reveal>
          <h2>{T.cta.hiring[0]}<span className="grad-text">{T.cta.hiring[1]}</span>{T.cta.hiring[2]}<span className="grad-text">{T.cta.hiring[3]}</span>{T.cta.hiring[4]}</h2>
          <XpCta email={settings.email} whatsapp={settings.whatsapp} />
        </div>
      </section>
    </>
  );
}
