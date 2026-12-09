import "server-only";

/** Shared by the /api/claims routes, which forward to apps/api. */
export async function readJson(req: Request): Promise<Record<string, unknown>> {
  const body = await req.json().catch(() => null);
  return body && typeof body === "object" ? (body as Record<string, unknown>) : {};
}

export async function relay(res: Promise<Response>) {
  try {
    const r = await res;
    const body = await r.json().catch(() => ({ error: "Unexpected response." }));
    return Response.json(body, { status: r.status, headers: { "cache-control": "no-store" } });
  } catch (err) {
    console.error(`claims proxy: API unreachable: ${(err as Error).message}`);
    return Response.json({ error: "Claims are unavailable right now. Try again in a moment." }, { status: 503 });
  }
}
