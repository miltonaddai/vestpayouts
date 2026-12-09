import { randomInt } from "node:crypto";
import {
  claimInputSchema,
  formatWeiAsEth,
  type ChainId,
  type ClaimStatus,
  type Database,
} from "@vestpayouts/shared";
import { alchemyUrlFor, rpcUrlFor, serviceClient, triggerRevalidate } from "./env";
import { redactRpcText } from "./rpc";
import { refreshPayoutStats } from "./refresh-stats";

/**
 * Self-transfer wallet claims.
 *
 * A visitor starts a claim and gets a unique amount (0.00001000–0.00009999 ETH). Sending exactly
 * that amount from the wallet to itself, on Base or Arbitrum, after the claim started proves they
 * control the wallet: nothing leaves it but gas. The browser then polls `checkClaim`, which looks
 * for the transfer on its own (Alchemy) or verifies a pasted tx hash.
 */

type ClaimRow = Database["public"]["Tables"]["wallet_claims"]["Row"];

const CHAIN_IDS: ChainId[] = ["base", "arbitrum"];
/** Amounts are CODE × 10^10 wei, CODE in [1000, 9999]: 0.00001000–0.00009999 ETH. */
const AMOUNT_STEP = BigInt(10) ** BigInt(10);
/** Pending claims one wallet may open per hour. */
const MAX_PENDING_PER_HOUR = 5;
/** Checks closer together than this reuse the last result instead of calling the chain. */
const CHECK_INTERVAL_MS = 8_000;
/** Block clocks and the database clock can disagree a little. */
const CLOCK_SLACK_S = 120;

export class ClaimError extends Error {
  constructor(
    message: string,
    readonly status: 400 | 404 | 409 | 429 | 500 = 400,
  ) {
    super(message);
  }
}

const autoDetect = () => CHAIN_IDS.some((c) => alchemyUrlFor(c));

function toStatus(row: ClaimRow, message?: string): ClaimStatus {
  const expired = row.status === "pending" && Date.parse(row.expires_at) <= Date.now();
  return {
    id: row.id,
    wallet: row.wallet,
    state: expired ? "expired" : row.status,
    amountWei: String(row.amount_wei),
    amountEth: formatWeiAsEth(String(row.amount_wei)),
    expiresAt: row.expires_at,
    chain: row.chain,
    txHash: row.tx_hash,
    autoDetect: autoDetect(),
    ...(message ? { message } : {}),
  };
}

export async function startClaim(body: unknown): Promise<ClaimStatus> {
  const parsed = claimInputSchema.safeParse(body);
  if (!parsed.success) throw new ClaimError(parsed.error.issues.map((i) => i.message).join(" "));
  const input = parsed.data;
  const db = serviceClient();

  const hourAgo = new Date(Date.now() - 3600_000).toISOString();
  const recent = await db
    .from("wallet_claims")
    .select("amount_wei")
    .eq("wallet", input.wallet)
    .eq("status", "pending")
    .gte("created_at", hourAgo);
  if (recent.error) throw new ClaimError(recent.error.message, 500);
  if (recent.data.length >= MAX_PENDING_PER_HOUR) {
    throw new ClaimError("Too many claims for this wallet in the last hour. Finish one or try again later.", 429);
  }

  // Each open claim on a wallet gets a different amount, so a transfer proves exactly one of them.
  const amount = pickClaimAmount(new Set(recent.data.map((r) => String(r.amount_wei))));

  const { data, error } = await db
    .from("wallet_claims")
    .insert({
      wallet: input.wallet,
      amount_wei: amount,
      display_name: input.display_name,
      x_handle: input.x_handle || null,
      instagram_handle: input.instagram_handle || null,
      youtube_handle: input.youtube_handle || null,
      tiktok_handle: input.tiktok_handle || null,
      url: input.url || null,
    })
    .select("*")
    .single();
  if (error) throw new ClaimError(error.message, 500);
  return toStatus(data);
}

export async function checkClaim(id: string, txHash?: string): Promise<ClaimStatus> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new ClaimError("Unknown claim.", 404);
  const tx = txHash?.trim().toLowerCase() || "";
  if (tx && !/^0x[0-9a-f]{64}$/.test(tx)) throw new ClaimError("That doesn't look like a transaction hash (0x + 64 characters).");

  const db = serviceClient();
  const { data: row, error } = await db.from("wallet_claims").select("*").eq("id", id).maybeSingle();
  if (error) throw new ClaimError(error.message, 500);
  if (!row) throw new ClaimError("Unknown claim.", 404);
  if (row.status !== "pending") return toStatus(row);
  if (Date.parse(row.expires_at) <= Date.now()) {
    await db.from("wallet_claims").update({ status: "expired" }).eq("id", id).eq("status", "pending");
    return toStatus({ ...row, status: "expired" });
  }
  // Polling is cheap for us only if most polls skip the chain. Pasted hashes always run.
  if (!tx && row.last_checked_at && Date.now() - Date.parse(row.last_checked_at) < CHECK_INTERVAL_MS) {
    return toStatus(row);
  }
  await db.from("wallet_claims").update({ last_checked_at: new Date().toISOString() }).eq("id", id);

  const notBefore = Math.floor(Date.parse(row.created_at) / 1000) - CLOCK_SLACK_S;
  const want = BigInt(String(row.amount_wei));

  if (tx) {
    const result = await verifyTxHash(tx, row.wallet, want, notBefore);
    if ("message" in result) return toStatus(row, result.message);
    return confirm(row, result.chain, tx);
  }
  if (!autoDetect()) return toStatus(row);
  const found = await findSelfTransfer(row.wallet, want, notBefore);
  return found ? confirm(row, found.chain, found.hash) : toStatus(row);
}

/** A claim amount in wei that no other open claim on the wallet uses. `rand` is for tests. */
export function pickClaimAmount(taken: Set<string>, rand: (min: number, max: number) => number = randomInt) {
  if (taken.size >= 9000) throw new ClaimError("Too many open claims for this wallet.", 429);
  let amount = "";
  do amount = (BigInt(rand(1000, 10_000)) * AMOUNT_STEP).toString();
  while (taken.has(amount));
  return amount;
}

async function confirm(row: ClaimRow, chain: ChainId, txHash: string): Promise<ClaimStatus> {
  const db = serviceClient();
  const now = new Date().toISOString();
  const updated = await db
    .from("wallet_claims")
    .update({ status: "verified", chain, tx_hash: txHash, verified_at: now })
    .eq("id", row.id)
    .eq("status", "pending")
    .select("*");
  if (updated.error) {
    if (updated.error.code === "23505") return toStatus(row, "That transaction already verified another claim.");
    throw new ClaimError(updated.error.message, 500);
  }
  // Another check verified it a moment ago: it already wrote the profile.
  if (!updated.data.length) {
    const again = await db.from("wallet_claims").select("*").eq("id", row.id).single();
    return toStatus(again.data ?? row);
  }

  // The owner's latest verified claim wins, over older claims and admin labels alike.
  const wallet = await db.from("wallets").upsert({
    address: row.wallet,
    display_name: row.display_name,
    // Every field is written, so a handle left blank in a new claim removes the old one.
    x_handle: row.x_handle,
    instagram_handle: row.instagram_handle,
    youtube_handle: row.youtube_handle,
    tiktok_handle: row.tiktok_handle,
    url: row.url,
    claimed_at: now,
    claim_chain: chain,
    claim_tx_hash: txHash,
  });
  if (wallet.error) throw new ClaimError(wallet.error.message, 500);
  await db
    .from("wallet_claims")
    .update({ status: "superseded" })
    .eq("wallet", row.wallet)
    .eq("status", "pending");
  console.log(JSON.stringify({ type: "wallet_claimed", wallet: row.wallet, chain, tx: txHash }));

  // Leaderboard labels live in precomputed stats; rebuild them, then expire cached pages.
  void refreshPayoutStats()
    .then(() => triggerRevalidate())
    .catch((err) => console.warn(`claim refresh failed: ${(err as Error).message}`));

  return toStatus({ ...row, status: "verified", chain, tx_hash: txHash, verified_at: now });
}

/** One JSON-RPC call, no retries: the browser is waiting and will poll again. */
async function rpc<T>(url: string, method: string, params: unknown[]): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", "user-agent": "vestpayouts-claims/1.0" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status}`);
  const json = (await res.json()) as { result?: T; error?: { message: string } };
  if (json.error) throw new Error(`${method}: ${json.error.message}`);
  return json.result as T;
}

interface AssetTransfer {
  hash: string;
  from: string;
  to: string | null;
  rawContract: { value: string | null };
  metadata?: { blockTimestamp?: string };
}

/** Exported for tests. Newest self-transfers of the wallet on each chain; returns the first with the exact amount. */
export async function findSelfTransfer(wallet: string, want: bigint, notBefore: number) {
  const results = await Promise.all(
    CHAIN_IDS.map(async (chain) => {
      const url = alchemyUrlFor(chain);
      if (!url) return null;
      // "external" covers ordinary wallets. "internal" covers smart wallets (e.g. Coinbase Smart
      // Wallet), whose ETH moves inside a contract call. Alchemy has no "internal" on Arbitrum.
      for (const category of chain === "base" ? [["external"], ["internal"]] : [["external"]]) {
        try {
          const { transfers } = await rpc<{ transfers: AssetTransfer[] }>(url, "alchemy_getAssetTransfers", [
            {
              fromBlock: "0x0",
              toBlock: "latest",
              fromAddress: wallet,
              toAddress: wallet,
              category,
              excludeZeroValue: true,
              withMetadata: true,
              order: "desc",
              maxCount: "0x14",
            },
          ]);
          for (const t of transfers) {
            const ts = t.metadata?.blockTimestamp ? Date.parse(t.metadata.blockTimestamp) / 1000 : 0;
            if (ts < notBefore) break; // Newest first: everything after this is older.
            if (t.rawContract.value && BigInt(t.rawContract.value) === want && (await succeeded(chain, t.hash))) {
              return { chain, hash: t.hash.toLowerCase() };
            }
          }
        } catch (err) {
          if (category[0] === "external") {
            console.warn(`claim lookup ${chain}: ${redactRpcText((err as Error).message).slice(0, 160)}`);
          }
        }
      }
      return null;
    }),
  );
  return results.find((r) => r) ?? null;
}

async function succeeded(chain: ChainId, hash: string) {
  const receipt = await rpc<{ status: string } | null>(rpcUrlFor(chain), "eth_getTransactionReceipt", [hash]);
  return receipt?.status === "0x1";
}

interface RpcTx {
  from: string;
  to: string | null;
  value: string;
  blockNumber: string | null;
}

/** Checks a pasted hash on both chains. Only works for ordinary wallets, where the tx itself is the transfer. */
export async function verifyTxHash(
  hash: string,
  wallet: string,
  want: bigint,
  notBefore: number,
): Promise<{ chain: ChainId } | { message: string }> {
  for (const chain of CHAIN_IDS) {
    const url = rpcUrlFor(chain);
    let t: RpcTx | null;
    try {
      t = await rpc<RpcTx | null>(url, "eth_getTransactionByHash", [hash]);
    } catch (err) {
      console.warn(`claim tx ${chain}: ${redactRpcText((err as Error).message).slice(0, 160)}`);
      continue;
    }
    if (!t) continue;
    if (!t.blockNumber) return { message: "That transaction is still pending. Check again in a few seconds." };
    if (t.from.toLowerCase() !== wallet || t.to?.toLowerCase() !== wallet) {
      return { message: "That transaction isn't from this wallet to itself." };
    }
    if (BigInt(t.value) !== want) {
      return { message: `That transaction sent ${formatWeiAsEth(BigInt(t.value))} ETH, not ${formatWeiAsEth(want)} ETH.` };
    }
    const block = await rpc<{ timestamp: string }>(url, "eth_getBlockByNumber", [t.blockNumber, false]);
    if (parseInt(block.timestamp, 16) < notBefore) {
      return { message: "That transaction was sent before this claim started. Send a new one." };
    }
    if (!(await succeeded(chain, hash))) return { message: "That transaction failed on-chain." };
    return { chain };
  }
  return { message: "Couldn't find that transaction on Base or Arbitrum yet. Check again in a few seconds." };
}
