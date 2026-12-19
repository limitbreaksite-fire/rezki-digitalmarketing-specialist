import Link from "next/link";
import Icon from "./Icon";
import { ui } from "@/lib/dict";

const SOCIALS = [["linkedin", "LinkedIn"], ["instagram", "Instagram"], ["tiktok", "TikTok"], ["threads", "Threads"]];

export default function Footer({ settings, locale = "en" }) {
  const T = ui(locale).footer;
  const tagline = locale === "id" ? (settings.taglineId || "Performance Marketing · SEO · Digital Marketing") : settings.tagline;
  const s = settings.social || {};
  return (
    <footer className="site-footer">
      <div className="container footer-in">
        <div className="footer-brand">
          <img src="/brand/logo-full-white.png" alt="Rezz.studio — creativity on the blood, business designers" width="130" height="141" loading="lazy" />
          <p>{tagline}<br />{T.based} {settings.location} · {T.open}</p>
        </div>
        <nav className="footer-links" aria-label={T.nav}>
          <Link href="/work">{T.about}</Link>
          <Link href="/experience">{T.exp}</Link>
          <Link href="/about">{T.work}</Link>
          <Link href="/articles">{T.thought}</Link>
          <Link href="/feed.xml">RSS</Link>
        </nav>
        <div className="footer-social">
          {SOCIALS.map(([k, label]) => {
            const url = s[k] || (k === "linkedin" ? "https://www.linkedin.com/in/rezki-xii" : "");
            return url
              ? <a key={k} href={url} target="_blank" rel="noopener noreferrer"><Icon name={k} size={18} /> {label}</a>
              : <span key={k} className="soc-off" title="Belum diisi — atur di Admin › Pengaturan › Media sosial"><Icon name={k} size={18} /> {label}</span>;
          })}
          {s.youtube && <a href={s.youtube} target="_blank" rel="noopener noreferrer"><Icon name="youtube" size={18} /> YouTube</a>}
          <a href={`mailto:${settings.email}`}><Icon name="mail" size={18} /> Email</a>
        </div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} {settings.siteName}. {T.rights}</div>
    </footer>
  );
}
