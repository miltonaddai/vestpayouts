import { test } from "node:test";
import assert from "node:assert/strict";
import { CHAINS, PAYOUT_WALLET_EVENT_TOPIC } from "@vestpayouts/shared";
import { decodeWalletPayout, transferToRow } from "../src/ingest";

const base = CHAINS.base;
const pad = (hex: string) => "0x" + hex.replace(/^0x/, "").padStart(64, "0");

// A real payout from Vest's Base payout wallet (Dec 2026): 82.943458 USDC.
const walletLog = {
  address: base.payoutWallet,
  topics: [
    PAYOUT_WALLET_EVENT_TOPIC,
    "0x7434175266d95d29ca4048576f009476b3d28ba484108d6ee91a98eb3e239223",
    pad("bd5df1f2b3333927d05bc21b530d54b6f4602f58"),
    pad("5c1f88fa10882791bd77a468c59085cc55d35daa"),
  ],
  data:
    "0x0000000000000000000000000000000000000000000000000000000004f19de2" +
    "b884f35c064c22c9c52ea965edd2e66f79fd3b6e03708a45c8c457f34bf6e6e3",
  blockNumber: "0x4629c58",
  transactionHash: "0x" + "AB".repeat(32),
  logIndex: "0x1f",
};

test("payout wallet event decodes to the recipient and USDC amount", () => {
  const d = decodeWalletPayout(base, walletLog);
  assert.ok(d);
  assert.equal(d.wallet, "0x5c1f88fa10882791bd77a468c59085cc55d35daa");
  assert.equal(Number(d.micros) / 1e6, 82.943458);
  assert.equal(d.logIndex, 31);
  assert.equal(d.tx, "0x" + "ab".repeat(32));
});

test("payout wallet events paying Vest's own contract are skipped", () => {
  const toVest = { ...walletLog, topics: [...walletLog.topics.slice(0, 3), pad(base.payoutContract)] };
  assert.equal(decodeWalletPayout(base, toVest), null);
  assert.equal(decodeWalletPayout(base, { ...walletLog, topics: ["0x" + "00".repeat(32), ...walletLog.topics.slice(1)] }), null);
});

const transfer = (to: string) => ({
  hash: "0x" + "cd".repeat(32),
  from: base.payoutWallet,
  to,
  value: 505.715808,
  uniqueId: `0x${"cd".repeat(32)}:log:0x4f`,
  blockNum: "0x4629c58",
  rawContract: { value: "0x1e249c60", address: base.usdc, decimal: "0x6" },
  metadata: { blockTimestamp: "2026-12-27T12:00:00.000Z" },
});

test("USDC transfers to traders become payouts; redeposits into Vest do not", () => {
  const row = transferToRow(base, transfer("0x5c1f88fa10882791bd77a468c59085cc55d35daa"));
  assert.ok(row);
  assert.equal(row.amount_usd, 505.715808);
  assert.equal(row.log_index, 0x4f);
  assert.equal(transferToRow(base, transfer(base.payoutContract)), null);
  assert.equal(transferToRow(base, transfer(base.payoutWallet)), null);
});
