export type ChainId = "base" | "arbitrum";

export interface ChainConfig {
  id: ChainId;
  name: string;
  /**
   * Vest's original withdrawal contract. Until Dec 23, 2026 it sent every
   * payout; since then it sends Trading Balance withdrawals only.
   */
  payoutContract: `0x${string}`;
  /** Wallet that has sent Payout Balance withdrawals since Dec 23, 2026 (Vest exchange notice). */
  payoutWallet: `0x${string}`;
  /** First block with activity on payoutWallet: where its one-time backfill starts. */
  payoutWalletFromBlock: number;
  usdc: `0x${string}`;
  explorer: string;
  explorerName: string;
  defaultRpc: string;
  rpcEnv: string;
  /** Max block span per eth_getLogs request the default public RPC accepts. */
  logChunk: number;
  confirmations: number;
}

/** keccak topic0 of the event Vest's payout contract emits for every USDC withdrawal. */
export const PAYOUT_EVENT_TOPIC =
  "0x4bd6ed09a0f43383f998beb71712934b2b3091b8fa094ba5c8e844f426474148";

/** Event the payout wallet emits for each payout sent to a trader's wallet:
 *  topics[3] recipient, data[0] amount (USDC, 6 decimals). The wallet emits a
 *  different event when a payout is redeposited into Vest; those are skipped. */
export const PAYOUT_WALLET_EVENT_TOPIC =
  "0x521f5e5e539acf8d5620309c1ea9b87be10785cd4d69a8ddf77dae473ac2b6b9";

/** EOA that submits payout transactions on both chains (useful for verification). */
export const VEST_PAYOUT_RELAYER = "0x2cea8ffefcc17a7098445ee0a5cf3230d5b893d2";

/** EOA that submits the payout wallets' transactions on both chains. */
export const VEST_PAYOUT_WALLET_SENDER = "0x53b3c1b71b261ec4cb439c4eb627148d22dcea92";

export const CHAINS: Record<ChainId, ChainConfig> = {
  base: {
    id: "base",
    name: "Base",
    payoutContract: "0x55133c825603e6a5b9e911abab23e75dc3bb07af",
    payoutWallet: "0x8b87ef14670ffab5b8cc355e47f43d684d60e95b",
    payoutWalletFromBlock: 73_576_162,
    usdc: "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
    explorer: "https://basescan.org",
    explorerName: "BaseScan",
    defaultRpc: "https://base-rpc.publicnode.com",
    rpcEnv: "BASE_RPC_URL",
    logChunk: 50_000,
    confirmations: 300,
  },
  arbitrum: {
    id: "arbitrum",
    name: "Arbitrum One",
    payoutContract: "0xb2f86eae1197032fa85389cc6c0f3b06b58dd1ea",
    payoutWallet: "0x94512b759cace51b31cb252d112bf943a3fb36e2",
    payoutWalletFromBlock: 535_399_215,
    usdc: "0xaf88d065e77c8cc2239327c5edb3a432268e5831",
    explorer: "https://arbiscan.io",
    explorerName: "Arbiscan",
    defaultRpc: "https://arb1.arbitrum.io/rpc",
    rpcEnv: "ARBITRUM_RPC_URL",
    logChunk: 1_000_000,
    confirmations: 400,
  },
};

/** Vest's own addresses on a chain. USDC sent to one of them is money moving
 *  inside Vest (a payout redeposited to a Trading Balance), not a payout. */
export function vestAddresses(chain: ChainConfig): string[] {
  return [chain.payoutContract, chain.payoutWallet];
}

export const CHAIN_IDS = Object.keys(CHAINS) as ChainId[];

export function txUrl(chain: ChainId, tx: string) {
  return `${CHAINS[chain].explorer}/tx/${tx}`;
}

export function addressUrl(chain: ChainId, address: string) {
  return `${CHAINS[chain].explorer}/address/${address}`;
}
