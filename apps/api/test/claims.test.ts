import { afterEach, test } from "node:test";
import assert from "node:assert/strict";

// Point both chains at Alchemy with a fake key before env.ts loads .env.local (it never overrides).
process.env.ALCHEMY_API_KEY = "test-key";
process.env.BASE_RPC_URL = "";
process.env.ARBITRUM_RPC_URL = "";

const { findSelfTransfer, pickClaimAmount, verifyTxHash } = await import("../src/claims");

const wallet = "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9f3e";
const other = "0x" + "99".repeat(20);
const want = BigInt(4821) * BigInt(10) ** BigInt(10); // 0.00004821 ETH
const hash = (n: number) => "0x" + n.toString(16).padStart(64, "0");
const startedAt = Date.parse("2026-12-08T12:00:00Z") / 1000;
const iso = (s: number) => new Date(s * 1000).toISOString();
const hexWei = (v: bigint) => "0x" + v.toString(16);

type Chain = "base" | "arbitrum";
type Handler = (params: any[]) => unknown;
interface FakeChain {
  methods: Record<string, Handler>;
  calls: { method: string; params: any[] }[];
}

/** Fake JSON-RPC: requests are routed to a chain by the Alchemy host in the URL. */
function fakeChains(setup: Partial<Record<Chain, Record<string, Handler>>>) {
  const chains: Record<Chain, FakeChain> = {
    base: { methods: setup.base ?? {}, calls: [] },
    arbitrum: { methods: setup.arbitrum ?? {}, calls: [] },
  };
  globalThis.fetch = (async (input: string | URL, init?: RequestInit) => {
    const url = String(input);
    const chain: Chain = url.includes("base-mainnet") ? "base" : "arbitrum";
    const { method, params } = JSON.parse(String(init?.body));
    chains[chain].calls.push({ method, params });
    const handler = chains[chain].methods[method];
    const body = handler
      ? (() => {
          try {
            return { jsonrpc: "2.0", id: 1, result: handler(params) };
          } catch (err) {
            return { jsonrpc: "2.0", id: 1, error: { code: -32600, message: (err as Error).message } };
          }
        })()
      : { jsonrpc: "2.0", id: 1, result: method === "alchemy_getAssetTransfers" ? { transfers: [] } : null };
    return new Response(JSON.stringify(body), { headers: { "content-type": "application/json" } });
  }) as typeof fetch;
  return chains;
}

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

const transfer = (over: { hash?: string; value?: bigint; at?: number } = {}) => ({
  hash: over.hash ?? hash(1),
  from: wallet,
  to: wallet,
  rawContract: { value: hexWei(over.value ?? want) },
  metadata: { blockTimestamp: iso(over.at ?? startedAt + 60) },
});
const ok = () => ({ status: "0x1" });

// ── pickClaimAmount ──────────────────────────────────────────────────────────

test("claim amounts are 0.00001000–0.00009999 ETH in 10^10 wei steps", () => {
  assert.equal(pickClaimAmount(new Set(), () => 1000), "10000000000000");
  assert.equal(pickClaimAmount(new Set(), () => 9999), "99990000000000");
  for (let i = 0; i < 200; i++) {
    const wei = BigInt(pickClaimAmount(new Set()));
    assert.ok(wei >= BigInt("10000000000000") && wei <= BigInt("99990000000000"));
    assert.equal(wei % BigInt(10) ** BigInt(10), BigInt(0));
  }
});

test("a new claim never reuses an amount already open on the wallet", () => {
  const draws = [4821, 4821, 1234];
  const amount = pickClaimAmount(new Set([(BigInt(4821) * BigInt(10) ** BigInt(10)).toString()]), () => draws.shift()!);
  assert.equal(amount, "12340000000000");
});

// ── findSelfTransfer (automatic detection) ───────────────────────────────────

test("finds the exact self-transfer on Base and asks Alchemy for wallet → itself", async () => {
  const chains = fakeChains({
    base: {
      alchemy_getAssetTransfers: ([q]) => (q.category[0] === "external" ? { transfers: [transfer()] } : { transfers: [] }),
      eth_getTransactionReceipt: ok,
    },
  });
  assert.deepEqual(await findSelfTransfer(wallet, want, startedAt), { chain: "base", hash: hash(1) });
  const query = chains.base.calls.find((c) => c.method === "alchemy_getAssetTransfers")!.params[0];
  assert.equal(query.fromAddress, wallet);
  assert.equal(query.toAddress, wallet);
  assert.equal(query.order, "desc");
});

test("finds it on Arbitrum too", async () => {
  fakeChains({
    arbitrum: { alchemy_getAssetTransfers: () => ({ transfers: [transfer({ hash: hash(7) })] }), eth_getTransactionReceipt: ok },
  });
  assert.deepEqual(await findSelfTransfer(wallet, want, startedAt), { chain: "arbitrum", hash: hash(7) });
});

test("ignores a different amount", async () => {
  fakeChains({
    base: { alchemy_getAssetTransfers: () => ({ transfers: [transfer({ value: want + BigInt(1) })] }), eth_getTransactionReceipt: ok },
  });
  assert.equal(await findSelfTransfer(wallet, want, startedAt), null);
});

test("ignores a matching amount sent before the claim started", async () => {
  fakeChains({
    base: { alchemy_getAssetTransfers: () => ({ transfers: [transfer({ at: startedAt - 1 })] }), eth_getTransactionReceipt: ok },
  });
  assert.equal(await findSelfTransfer(wallet, want, startedAt), null);
});

test("skips a newer wrong amount and still finds the match behind it", async () => {
  fakeChains({
    base: {
      alchemy_getAssetTransfers: () => ({
        transfers: [transfer({ hash: hash(2), value: BigInt(5), at: startedAt + 90 }), transfer({ hash: hash(3), at: startedAt + 30 })],
      }),
      eth_getTransactionReceipt: ok,
    },
  });
  assert.deepEqual(await findSelfTransfer(wallet, want, startedAt), { chain: "base", hash: hash(3) });
});

test("ignores a transfer whose transaction failed", async () => {
  fakeChains({
    base: { alchemy_getAssetTransfers: () => ({ transfers: [transfer()] }), eth_getTransactionReceipt: () => ({ status: "0x0" }) },
  });
  assert.equal(await findSelfTransfer(wallet, want, startedAt), null);
});

test("on Base, smart-wallet (internal) transfers count", async () => {
  fakeChains({
    base: {
      alchemy_getAssetTransfers: ([q]) => (q.category[0] === "internal" ? { transfers: [transfer({ hash: hash(4) })] } : { transfers: [] }),
      eth_getTransactionReceipt: ok,
    },
  });
  assert.deepEqual(await findSelfTransfer(wallet, want, startedAt), { chain: "base", hash: hash(4) });
});

test("never asks Arbitrum for internal transfers (Alchemy doesn't support them there)", async () => {
  const chains = fakeChains({});
  await findSelfTransfer(wallet, want, startedAt);
  const categories = chains.arbitrum.calls.map((c) => c.params[0].category[0]);
  assert.deepEqual(categories, ["external"]);
});

test("an RPC error on one chain doesn't stop the other", async () => {
  fakeChains({
    base: {
      alchemy_getAssetTransfers: () => {
        throw new Error("boom");
      },
    },
    arbitrum: { alchemy_getAssetTransfers: () => ({ transfers: [transfer({ hash: hash(5) })] }), eth_getTransactionReceipt: ok },
  });
  assert.deepEqual(await findSelfTransfer(wallet, want, startedAt), { chain: "arbitrum", hash: hash(5) });
});

// ── verifyTxHash (pasted hash) ───────────────────────────────────────────────

const rpcTx = (over: Partial<{ from: string; to: string; value: bigint; blockNumber: string | null }> = {}) => ({
  from: over.from ?? wallet,
  to: over.to ?? wallet,
  value: hexWei(over.value ?? want),
  blockNumber: over.blockNumber === undefined ? "0x10" : over.blockNumber,
});
const block = (at = startedAt + 60) => () => ({ timestamp: "0x" + at.toString(16) });

test("accepts a pasted hash for the right self-transfer", async () => {
  fakeChains({ arbitrum: { eth_getTransactionByHash: () => rpcTx(), eth_getBlockByNumber: block(), eth_getTransactionReceipt: ok } });
  assert.deepEqual(await verifyTxHash(hash(1), wallet, want, startedAt), { chain: "arbitrum" });
});

test("explains what's wrong with a pasted hash", async () => {
  const cases: [string, Record<string, Handler>, RegExp][] = [
    ["pending", { eth_getTransactionByHash: () => rpcTx({ blockNumber: null }) }, /still pending/],
    ["other sender", { eth_getTransactionByHash: () => rpcTx({ from: other }) }, /isn't from this wallet to itself/],
    ["other recipient", { eth_getTransactionByHash: () => rpcTx({ to: other }) }, /isn't from this wallet to itself/],
    ["wrong amount", { eth_getTransactionByHash: () => rpcTx({ value: BigInt("20000000000000") }) }, /sent 0\.00002 ETH, not 0\.00004821 ETH/],
    ["too early", { eth_getTransactionByHash: () => rpcTx(), eth_getBlockByNumber: block(startedAt - 5) }, /before this claim started/],
    [
      "failed",
      { eth_getTransactionByHash: () => rpcTx(), eth_getBlockByNumber: block(), eth_getTransactionReceipt: () => ({ status: "0x0" }) },
      /failed on-chain/,
    ],
  ];
  for (const [name, base, expected] of cases) {
    fakeChains({ base });
    const result = await verifyTxHash(hash(1), wallet, want, startedAt);
    assert.ok("message" in result && expected.test(result.message), `${name}: ${JSON.stringify(result)}`);
  }
});

test("matches the wallet case-insensitively (RPCs may return checksummed addresses)", async () => {
  const checksummed = "0x1A2b3C4d5E6f7A8b9C0d1E2f3A4b5C6d7E8f9F3e";
  fakeChains({
    base: {
      eth_getTransactionByHash: () => rpcTx({ from: checksummed, to: checksummed }),
      eth_getBlockByNumber: block(),
      eth_getTransactionReceipt: ok,
    },
  });
  assert.deepEqual(await verifyTxHash(hash(1), wallet, want, startedAt), { chain: "base" });
});

test("a hash on neither chain says so", async () => {
  fakeChains({});
  const result = await verifyTxHash(hash(1), wallet, want, startedAt);
  assert.ok("message" in result && /Couldn't find that transaction/.test(result.message));
});
