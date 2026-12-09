import { z } from "zod";
import type { ChainId } from "./chains";
import { normalizeHandle, SOCIALS, type SocialNetwork } from "./socials";

/** How long a visitor has to send the self-transfer after starting a claim. */
export const CLAIM_TTL_HOURS = 24;

const handle = (network: SocialNetwork) =>
  z
    .string()
    .max(200)
    .transform((v) => normalizeHandle(network, v))
    .refine((v) => v === "" || SOCIALS[network].pattern.test(v), `${SOCIALS[network].name} handle must be ${SOCIALS[network].rule}.`)
    .optional()
    .default("");

export const claimInputSchema = z.object({
  wallet: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^0x[0-9a-f]{40}$/, "Wallet must be a full 0x address."),
  display_name: z.string().trim().min(1, "Add a display name.").max(60, "Display name is 60 characters max."),
  x_handle: handle("x"),
  instagram_handle: handle("instagram"),
  youtube_handle: handle("youtube"),
  tiktok_handle: handle("tiktok"),
  url: z
    .string()
    .trim()
    .max(200, "Link is 200 characters max.")
    .refine((v) => v === "" || /^https?:\/\/\S+$/i.test(v), "Link must start with https://")
    .optional()
    .default(""),
});

export type ClaimInput = z.input<typeof claimInputSchema>;

export type ClaimState = "pending" | "verified" | "expired" | "superseded";

/** What the claim endpoints return to the browser. */
export interface ClaimStatus {
  id: string;
  wallet: string;
  state: ClaimState;
  /** Exact amount to send, in wei (decimal string) and as ETH text for display. */
  amountWei: string;
  amountEth: string;
  expiresAt: string;
  chain: ChainId | null;
  txHash: string | null;
  /** True when the server can find the transfer by itself; otherwise ask for the tx hash. */
  autoDetect: boolean;
  /** Present when a check ran and found nothing usable, e.g. a wrong amount in a pasted tx. */
  message?: string;
}

/** Wei (decimal string) → ETH text without trailing zeros, e.g. "0.00004821". */
export function formatWeiAsEth(wei: string | bigint) {
  // BigInt() calls rather than 10n literals: the web app's TS target predates bigint literals.
  const v = BigInt(wei);
  const unit = BigInt("1000000000000000000");
  const whole = v / unit;
  const frac = (v % unit).toString().padStart(18, "0").replace(/0+$/, "");
  return frac ? `${whole}.${frac}` : whole.toString();
}
