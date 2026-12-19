import { getSettings, saveSettings } from "@/lib/db";
import { parseVideo } from "@/lib/video";
import { bad, json, readBody, revalidateSite, str, strList } from "@/lib/api-helpers";

const up = (t) => str(t, 40).trim().toUpperCase().replace(/\{WORD\}/g, "{word}");
function cleanHeadlines(v) {
  return (Array.isArray(v) ? v : []).slice(0, 8).map((h) => ({
    lines: (Array.isArray(h?.lines) ? h.lines : []).map(up).filter(Boolean).slice(0, 5),
    words: strList(h?.words, 10, 18).map((x) => x.toUpperCase()),
  }));
}

export async function GET() { return json(await getSettings()); }

export async function PUT(request) {
  const b = await readBody(request);
  if (!b) return bad("Body tidak valid");
  const s = b.social || {}, im = b.images || {};
  const st = b.story || {};
  const cleanVideo = (v) => { const u = str(v, 500).trim(); return u && parseVideo(u)?.type === "file" ? u : ""; };
  const story = {
    corner: st.corner === "square" ? "square" : "rounded",
    steps: (Array.isArray(st.steps) ? st.steps : []).slice(0, 12).map((x) => ({
      title: str(x?.title, 80), text: str(x?.text, 160), image: str(x?.image, 500), video: cleanVideo(x?.video),
    })),
  };
  const pp = b.people || {};
  const people = {
    corner: pp.corner === "square" ? "square" : "rounded",
    items: (Array.isArray(pp.items) ? pp.items : []).slice(0, 12).map((x) => ({
      role: str(x?.role, 80), sub: str(x?.sub, 80), bio: str(x?.bio, 400), image: str(x?.image, 500),
    })),
  };
  const saved = await saveSettings({
    story, people, heroHeadlines: cleanHeadlines(b.heroHeadlines),
    siteName: str(b.siteName, 80), siteUrl: str(b.siteUrl, 200).replace(/\/$/, ""), tagline: str(b.tagline, 160),
    metaTitleTemplate: str(b.metaTitleTemplate, 120) || "%title% | Rezz",
    defaultMetaDescription: str(b.defaultMetaDescription, 320), authorName: str(b.authorName, 80), authorUrl: str(b.authorUrl, 200),
    location: str(b.location, 80), email: str(b.email, 120), whatsapp: str(b.whatsapp, 20).replace(/[^\d]/g, ""), language: b.language === "en" ? "en" : "id",
    defaultOgImage: str(b.defaultOgImage, 500) || "/og-default.png",
    social: { linkedin: str(s.linkedin, 200), instagram: str(s.instagram, 200), youtube: str(s.youtube, 200), tiktok: str(s.tiktok, 200), threads: str(s.threads, 200) },
    images: { heroPortrait: str(im.heroPortrait, 500), aboutHero: str(im.aboutHero, 500), ogImage: str(im.ogImage, 500) },
  });
  revalidateSite();
  return json(saved);
}
