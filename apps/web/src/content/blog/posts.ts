import type { CoverKind } from "@/components/articles/graphics";

export type ArticleCategory = "updates" | "comparisons" | "policy" | "guides";

export const CATEGORIES: { id: ArticleCategory; label: string; description: string }[] = [
  { id: "updates", label: "Updates", description: "New Vest plans, offers and platform changes." },
  { id: "comparisons", label: "Comparisons", description: "Vest vs other prop firms on rules, plans, pricing and payouts." },
  { id: "policy", label: "Policy Alerts", description: "Rule changes and fine print traders might miss." },
  { id: "guides", label: "Guides", description: "Step-by-step explainers for getting paid on Vest." },
];

export const categoryLabel = (id: ArticleCategory) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

export interface TocItem {
  id: string;
  label: string;
}

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  keywords: string[];
  readingMinutes: number;
  category: ArticleCategory;
  cover: CoverKind;
  /** Section anchors shown in the table of contents. Must match the H2 ids in the article. */
  toc?: TocItem[];
}

export const POST_META: PostMeta[] = [
  {
    slug: "vest-january-2027-trading-competition",
    title: "Vest January 2027 Trading Competition: $100,000 in Prizes, Two Leaderboards and the Fine Print",
    description:
      "Vest's January 2027 trading competition explained: $100,000 in USDC prizes, new dollar and percent PnL leaderboards, bonus draws by account size, the $10,000 minimum, and what changed from December.",
    published: "2027-01-02",
    updated: "2027-01-02",
    keywords: ["Vest trading competition", "Vest January 2027 competition", "Vest competition rules", "prop firm trading competition", "Vest prizes"],
    readingMinutes: 6,
    category: "updates",
    cover: "updates",
    toc: [
      { id: "how-the-january-competition-works", label: "How the January competition works" },
      { id: "what-changed-from-december", label: "What changed from December" },
      { id: "the-two-leaderboards-dollar-pnl-and-percent-pnl", label: "The two leaderboards: dollar PnL and percent PnL" },
      { id: "bonus-draws-by-account-size", label: "Bonus draws by account size" },
      { id: "fine-print-traders-might-miss", label: "Fine print traders might miss" },
      { id: "how-prizes-are-paid", label: "How prizes are paid" },
    ],
  },
  {
    slug: "december-2026-prop-firm-payout-rule-changes",
    title: "December 2026 Prop Firm Payout Rule Changes: Topstep, FTMO, FundedNext and Tradeify",
    description:
      "The payout changes prop firms made in December 2026: Topstep's Final Payout option and returned-payout fee, FTMO Futures' funded consistency rule, FundedNext's per-method payout limits, Tradeify's Growth Gauntlet and Vest's new Payout Balance.",
    published: "2026-12-29",
    updated: "2026-12-29",
    keywords: ["prop firm rule changes", "Topstep Call Up Final Payout", "FTMO Futures consistency rule", "FundedNext Futures withdrawal limits", "Tradeify Growth Gauntlet"],
    readingMinutes: 7,
    category: "policy",
    cover: "fineprint",
    toc: [
      { id: "what-changed-in-december", label: "What changed in December" },
      { id: "topstep-final-payouts-and-a-returned-payout-fee", label: "Topstep: Final Payouts and a returned-payout fee" },
      { id: "ftmo-futures-consistency-now-gates-payouts", label: "FTMO Futures: consistency now gates payouts" },
      { id: "fundednext-futures-payout-limits-by-method", label: "FundedNext Futures: payout limits by method" },
      { id: "tradeify-the-growth-gauntlet-replaces-growth", label: "Tradeify: the Growth Gauntlet replaces Growth" },
      { id: "vest-payouts-now-go-to-a-separate-balance", label: "Vest: payouts now go to a separate balance" },
      { id: "better-or-worse-for-traders", label: "Better or worse for traders?" },
      { id: "what-to-check-before-your-next-payout", label: "What to check before your next payout" },
    ],
  },
  {
    slug: "vest-payout-rules-plans-and-live-verification",
    title: "Vest Payout Rules, Plans and Live Verification Explained (December 2026)",
    description:
      "How Vest Capital's Instant and Evaluation plans work after the November and December 2026 changes, how payouts move through the new Payout Balance, and how to verify Vest payouts on-chain.",
    published: "2026-12-28",
    updated: "2026-12-28",
    keywords: ["Vest payout rules", "Vest plans", "Vest Payout Balance", "Vest payout wallets", "Vest payout verification"],
    readingMinutes: 9,
    category: "updates",
    cover: "updates",
    toc: [
      { id: "what-changed-at-vest-this-autumn", label: "What changed at Vest this autumn" },
      { id: "the-two-ways-to-get-funded", label: "The two ways to get funded" },
      { id: "loss-limits-after-november-23", label: "Loss limits after November 23" },
      { id: "how-a-vest-payout-moves-now", label: "How a Vest payout moves now" },
      { id: "verifying-payouts-after-the-wallet-change", label: "Verifying payouts after the wallet change" },
      { id: "holiday-hours-to-know", label: "Holiday hours to know" },
    ],
  },
  {
    slug: "vest-vs-topstep-vs-apex",
    title: "Vest vs Topstep vs Apex: Payout Rules, Drawdown and Account Models Compared",
    description:
      "Vest, Topstep and Apex side by side: instant funding vs evaluations, static vs trailing drawdown, consistency rules, payout caps, minimums and profit splits, checked against each firm's own rules.",
    published: "2026-12-28",
    updated: "2026-12-28",
    keywords: ["Vest vs Topstep", "Vest vs Apex", "prop firm payout rules", "prop firm comparison", "instant funding prop firm"],
    readingMinutes: 10,
    category: "comparisons",
    cover: "compare",
    toc: [
      { id: "three-different-models", label: "Three different models" },
      { id: "side-by-side", label: "Side by side" },
      { id: "drawdown-static-vs-trailing", label: "Drawdown: static vs trailing" },
      { id: "getting-paid", label: "Getting paid" },
      { id: "consistency-rules", label: "Consistency rules" },
      { id: "which-fits-you", label: "Which fits you" },
    ],
  },
  {
    slug: "prop-firm-payout-fine-print",
    title: "Prop Firm Payout and Rule Fine Print Traders Often Miss",
    description:
      "Consistency rules, trailing vs static drawdown, qualifying trading days, payout caps, safety nets and rule changes: the fine print that decides whether a prop firm payout actually arrives.",
    published: "2026-12-28",
    updated: "2026-12-28",
    keywords: ["prop firm payout rules", "prop firm consistency rule", "trailing drawdown", "prop firm payout caps", "prop firm rules"],
    readingMinutes: 9,
    category: "policy",
    cover: "fineprint",
    toc: [
      { id: "1-consistency-rules-can-raise-the-bar", label: "1. Consistency rules can raise the bar" },
      { id: "2-static-trailing-and-end-of-day-drawdown", label: "2. Static, trailing and end-of-day drawdown" },
      { id: "3-not-every-trading-day-counts", label: "3. Not every trading day counts" },
      { id: "4-caps-minimums-and-safety-nets", label: "4. Caps, minimums and safety nets" },
      { id: "5-a-payout-can-change-your-risk-limits", label: "5. A payout can change your risk limits" },
      { id: "6-rules-change-sometimes-only-for-new-accounts", label: "6. Rules change, sometimes only for new accounts" },
      { id: "7-where-the-money-lands-can-change-too", label: "7. Where the money lands can change too" },
      { id: "a-checklist-before-you-buy", label: "A checklist before you buy" },
    ],
  },
  {
    slug: "how-to-get-paid-on-vest",
    title: "How to Get Paid on Vest: Claim Profit and Withdraw USDC (2026 Guide)",
    description:
      "Step-by-step: how to claim profit from a Vest funded account, withdraw USDC to Base or Arbitrum, how long each step takes, limits, and mistakes to avoid.",
    published: "2026-11-05",
    updated: "2026-11-05",
    keywords: ["how to get paid on Vest", "Vest withdrawal", "Vest claim profit", "Vest payout time"],
    readingMinutes: 7,
    category: "guides",
    cover: "guide",
  },
  {
    slug: "vest-payout-proof",
    title: "Vest Payout Proof: How to Verify Any Vest Payout On-Chain",
    description:
      "Don't trust screenshots. Learn how to verify Vest payout proof on BaseScan and Arbiscan, which contracts Vest pays from, and how to spot fake payout claims.",
    published: "2026-11-05",
    updated: "2026-11-05",
    keywords: ["Vest payout proof", "is Vest legit", "Vest payouts verified", "Vest Markets proof of payout"],
    readingMinutes: 6,
    category: "guides",
    cover: "guide",
  },
  {
    slug: "vest-vs-competitors",
    title: "Vest vs Other Prop Firms: Payouts, Profit Split and Rules Compared",
    description:
      "How Vest Capital compares with typical futures, forex and crypto prop firms on payout speed, payout rails, profit split, drawdown rules and pricing.",
    published: "2026-11-05",
    updated: "2026-11-05",
    keywords: ["Vest vs competitors", "Vest vs prop firms", "best crypto prop firm payouts", "Vest alternative"],
    readingMinutes: 8,
    category: "comparisons",
    cover: "compare",
  },
  {
    slug: "vest-instant-vs-evaluation",
    title: "Vest Instant Account vs Evaluation: Which Gets You Paid Faster?",
    description:
      "Vest Instant Accounts pay a 95% split with no evaluation; evaluation accounts cost less per dollar of capital. Here's how the maths and the rules compare.",
    published: "2026-11-05",
    updated: "2026-11-05",
    keywords: ["Vest instant account", "Vest evaluation", "Vest Capital pricing", "Vest profit split"],
    readingMinutes: 6,
    category: "comparisons",
    cover: "compare",
  },
];

export const getPostMeta = (slug: string) => POST_META.find((p) => p.slug === slug) ?? null;
