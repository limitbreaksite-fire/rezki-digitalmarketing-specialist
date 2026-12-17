import { deleteLead, updateLead } from "@/lib/db";
import { STATUSES } from "@/lib/leadSchema";
import { bad, json, readBody, str } from "@/lib/api-helpers";

export async function PATCH(request, { params }) {
  const { id } = await params;
  const b = await readBody(request);
  if (!b) return bad("Data tidak valid.");
  const patch = {};
  if (b.status !== undefined) { if (!STATUSES.some((s) => s.key === b.status)) return bad("Status tidak valid."); patch.status = b.status; }
  if (b.notes !== undefined) patch.notes = str(b.notes, 2000);
  const lead = await updateLead(id, patch);
  return lead ? json({ lead }) : bad("Lead tidak ditemukan.", 404);
}
export async function DELETE(_req, { params }) {
  const { id } = await params;
  return (await deleteLead(id)) ? json({ ok: true }) : bad("Lead tidak ditemukan.", 404);
}
