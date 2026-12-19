import { notFound } from "next/navigation";
import SkillDetailPage from "@/components/site/SkillDetail";
import { SKILLS, getSkill } from "@/lib/skills";
import { getLocale } from "@/lib/i18n";

export function generateStaticParams() { return SKILLS.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const locale = await getLocale();
  const s = getSkill(slug, locale);
  if (!s) return {};
  const description = `${s.title}: ${s.tagline} ${s.editorial.quote}`;
  return {
    title: `${s.title} — ${s.editorial.headline.replace(/\.$/, "")}`,
    description,
    alternates: { canonical: `/stack/${s.slug}` },
    openGraph: { title: `${s.title} — Core Stack`, description, url: `/stack/${s.slug}`, type: "article" },
  };
}

export default async function StackPage({ params }) {
  const { slug } = await params;
  const locale = await getLocale();
  const skill = getSkill(slug, locale);
  if (!skill) notFound();
  return <SkillDetailPage skill={skill} locale={locale} />;
}
