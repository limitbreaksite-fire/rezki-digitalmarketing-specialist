import { getSettings, saveSettings } from "@/lib/db";
import { cleanAboutBg, cleanMindset, resolveAboutBg, MINDSET_DEFAULT } from "@/lib/appearance";
import { bad, json, readBody, revalidateSite } from "@/lib/api-helpers";

const view = (s) => ({
  mindset: {
    en: { ...MINDSET_DEFAULT.en, ...(s.mindset?.en || {}) },
    id: { ...MINDSET_DEFAULT.id, ...(s.mindset?.id || {}) },
  },
  aboutBg: resolveAboutBg(s.aboutBg),
  defaults: MINDSET_DEFAULT,
});

export async function GET() { return json(view(await getSettings())); }

export async function PUT(request) {
  const b = await readBody(request);
  if (!b || typeof b !== "object") return bad("Data tidak valid.");
  const mindset = cleanMindset(b.mindset);
  const aboutBg = cleanAboutBg(b.aboutBg);
  const saved = await saveSettings({ mindset, aboutBg });
  revalidateSite();
  return json(view(saved));
}
