import { getSettings, saveSettings } from "@/lib/db";
import { cleanExperience, resolveExperience } from "@/lib/experience";
import { bad, json, readBody, revalidateSite } from "@/lib/api-helpers";

export async function GET() {
  const s = await getSettings();
  return json(resolveExperience(s.experience));
}
export async function PUT(request) {
  const b = await readBody(request);
  if (!b || typeof b !== "object") return bad("Data tidak valid.");
  const experience = cleanExperience(b);
  await saveSettings({ experience });
  revalidateSite();
  return json(resolveExperience(experience));
}
