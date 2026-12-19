import Link from "next/link";
import Art from "@/components/site/Art";
import { getSettings, listArticles } from "@/lib/db";
import { getLocale } from "@/lib/i18n";
import { ui } from "@/lib/dict";
import { excerptFrom, fmtDate } from "@/lib/renderContent";
import { stripTags, words } from "@/lib/seo/text";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const id = (await getLocale()) === "id";
  return {
    title: id ? "Pemikiran — SEO, Performance Marketing & Strategi Digital" : "My Thought — SEO, Performance Marketing & Digital Strategy",
    description: id ? "Catatan dan artikel tentang SEO, performance marketing, media sosial, dan analitik dari Rezz." : "Notes and articles on SEO, performance marketing, social media, and analytics by Rezz.",
    alternates: { canonical: "/articles", types: { "application/rss+xml": "/feed.xml" } },
  };
}

export default async function ArticlesPage({ searchParams }) {
  const sp = await searchParams;
  const cat = typeof sp?.category === "string" ? sp.category : "";
  const [all, settings, locale] = await Promise.all([listArticles({ status: "published" }), getSettings(), getLocale()]);
  const T = ui(locale);
  const cats = [...new Set(all.map((a) => a.category).filter(Boolean))];
  const list = cat ? all.filter((a) => a.category === cat) : all;
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Blog", name: `${settings.siteName} — Articles`, url: `${settings.siteUrl}/articles`,
    blogPost: all.slice(0, 20).map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${settings.siteUrl}/articles/${a.slug}`, datePublished: a.publishedAt })),
  };
  return (
    <section className="page-top section-dark">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container">
        <div className="section-head stack">
          <h1 className="page-title">{T.nav.thought}</h1>
          <p className="section-sub">{T.thought.sub}</p>
        </div>
        {cats.length > 0 && (
          <ul className="chips" aria-label="Kategori">
            <li><Link href="/articles" className={!cat ? "active" : ""}>{T.thought.all}</Link></li>
            {cats.map((c) => <li key={c}><Link href={`/articles?category=${encodeURIComponent(c)}`} className={cat === c ? "active" : ""}>{c}</Link></li>)}
          </ul>
        )}
        {list.length === 0 ? <p className="empty">{locale === "id" ? "Belum ada artikel." : "No articles yet."}</p> : (
          <ul className="post-grid" data-stagger="0.08">
            {list.map((a) => (
              <li key={a.id}>
                <Link href={`/articles/${a.slug}`} className="post-card">
                  <Art variant="neon" src={a.featuredImage} alt={a.featuredAlt} className="post-art fill" />
                  <div className="post-body">
                    <span className="post-cat">{a.category || "Article"}</span>
                    <h2>{a.title}</h2>
                    <p>{excerptFrom(a, 140)}</p>
                    <span className="post-meta">{fmtDate(a.publishedAt)} · {Math.max(1, Math.round(words(stripTags(a.content)).length / 200))} {locale === "id" ? "menit baca" : "min read"}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
