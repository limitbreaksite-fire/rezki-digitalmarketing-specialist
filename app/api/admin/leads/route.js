import { listLeads } from "@/lib/db";
import { buildStats, filterLeads } from "@/lib/leadStats";
import { json } from "@/lib/api-helpers";

export async function GET(request) {
  const u = new URL(request.url);
  const days = [0, 7, 30, 90].includes(+u.searchParams.get("days")) ? +u.searchParams.get("days") : 30;
  const audience = u.searchParams.get("audience") || "all";
  const all = await listLeads();
  const stats = buildStats(all, { days, audience });
  const leads = filterLeads(all, { days, audience }).map(({ ipHash, ...l }) => l);
  return json({ stats, leads });
}
