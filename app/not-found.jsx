import Link from "next/link";
import { getLocale } from "@/lib/i18n";
import { ui } from "@/lib/dict";

export async function generateMetadata() { return { title: ui(await getLocale()).nf.title, robots: { index: false } }; }

export default async function NotFound() {
  const N = ui(await getLocale()).nf;
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeContent: "center", textAlign: "center", gap: 20, padding: 24, background: "#0a0a0c", color: "#fff" }}>
      <img src="/brand/logo-mark-white.png" alt="" width="56" style={{ margin: "0 auto" }} />
      <h1 style={{ fontFamily: "var(--font-display), Impact, sans-serif", fontSize: "clamp(64px,14vw,160px)", lineHeight: 0.9, margin: 0 }}>404</h1>
      <p style={{ color: "#9a9aa3", margin: 0 }}>{N.text}</p>
      <Link href="/" className="btn btn-outline" style={{ justifySelf: "center" }}>{N.back}</Link>
    </main>
  );
}
