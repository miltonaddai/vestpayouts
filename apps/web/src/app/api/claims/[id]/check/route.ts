import { backendFetch } from "@/lib/backend";
import { readJson, relay } from "@/lib/claims-proxy";

export const dynamic = "force-dynamic";

/** POST /api/claims/:id/check  { txHash? } → the claim's current state. Polled by the claim form. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return Response.json({ error: "Unknown claim." }, { status: 404 });
  const b = await readJson(req);
  const txHash = typeof b.txHash === "string" ? b.txHash.slice(0, 80) : undefined;
  return relay(backendFetch(`/claims/${id}/check`, { method: "POST", body: JSON.stringify({ txHash }) }));
}
