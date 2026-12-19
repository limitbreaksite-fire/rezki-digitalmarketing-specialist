"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { motion } from "motion/react";
import { useI18n } from "./I18n";

// Tombol EN | ID. Menyimpan pilihan di cookie lalu me-render ulang halaman.
export default function LangSwitch({ className = "" }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [pending, start] = useTransition();
  const set = (l) => {
    if (l === locale) return;
    document.cookie = `lang=${l}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = l;
    start(() => router.refresh());
  };
  return (
    <div className={`lang-sw ${className}`} role="group" aria-label={t.lang} data-pending={pending ? "1" : undefined}>
      {["en", "id"].map((l) => (
        <button key={l} type="button" className={l === locale ? "on" : ""} aria-pressed={l === locale} onClick={() => set(l)} lang={l}>
          {l === locale && <motion.i layoutId="lang-pill" className="lang-pill" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
          <span>{l.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}
