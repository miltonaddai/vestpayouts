import { backendFetch } from "@/lib/backend";
import { readJson, relay } from "@/lib/claims-proxy";

export const dynamic = "force-dynamic";

/** POST /api/claims  { wallet, display_name, x_handle?, instagram_handle?, youtube_handle?, tiktok_handle?, url? } → the amount to self-transfer. */
export async function POST(req: Request) {
  const b = await readJson(req);
  const pick = (k: string) => (typeof b[k] === "string" ? (b[k] as string).slice(0, 300) : undefined);
  const fields = ["wallet", "display_name", "x_handle", "instagram_handle", "youtube_handle", "tiktok_handle", "url"];
  const body = Object.fromEntries(fields.map((k) => [k, pick(k)]));
  return relay(backendFetch("/claims", { method: "POST", body: JSON.stringify(body) }));
}
