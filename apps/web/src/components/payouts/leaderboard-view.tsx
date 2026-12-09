import Link from "next/link";
import { VestHeroHeading } from "@/components/brand/vest-hero-icon";
import { SampleDataBanner } from "@/components/payouts/sample-banner";
import { LeaderboardPodium } from "@/components/payouts/leaderboard-podium";
import { LeaderboardTable } from "@/components/payouts/leaderboard-table";
import { ReferralPanel } from "@/components/referral/referral-cta";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { formatInt, formatUsd, shortAddress } from "@/lib/format";
import { getLeaderboard, getSummary } from "@/lib/payouts/repository";
import { absoluteUrl } from "@/lib/site";
import { PERIOD_LABEL, type Period } from "@/lib/payouts/types";
import { cn } from "@/lib/utils";

const TABS: { period: Period; href: string; short: string }[] = [
  { period: "all", href: "/leaderboard", short: "All" },
  { period: "30d", href: "/leaderboard/30d", short: "30d" },
  { period: "7d", href: "/leaderboard/7d", short: "7d" },
  { period: "24h", href: "/leaderboard/24h", short: "24h" },
];

export async function LeaderboardView({ period }: { period: Period }) {
  const [rows, summary] = await Promise.all([getLeaderboard(period, 500), getSummary()]);
  const window = summary.windows[period];
  return (
    <>
      {summary.isSample && <SampleDataBanner />}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Vest payout leaderboard — ${PERIOD_LABEL[period].toLowerCase()}`,
          itemListOrder: "https://schema.org/ItemListOrderDescending",
          numberOfItems: rows.length,
          itemListElement: rows.slice(0, 10).map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: r.label || (r.wallet ? shortAddress(r.wallet, 6) : "Trader"),
            url: r.wallet ? absoluteUrl(`/wallets/${r.wallet}`) : undefined,
          })),
        }}
      />
      <div className="px-6 pt-8 md:px-14">
        <Breadcrumbs items={[{ name: "Leaderboard", path: "/leaderboard" }]} />
        <p className="meta mt-6">§ 00 — Rankings</p>
        <h1 className="mt-3 max-w-full text-[clamp(1.75rem,8vw,2.25rem)] leading-[0.96] font-medium tracking-[-0.035em] text-ink md:text-[56px]">
          <VestHeroHeading>Vest payout leaderboard</VestHeroHeading>
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-[1.6] text-sub">
          Traders ranked by USDC received from Vest
          {period === "all" ? "" : ` in the ${PERIOD_LABEL[period].toLowerCase()}`}.
        </p>
        <p className="mt-3 max-w-2xl text-[15px] text-sub">
          <span className="tabular font-medium text-ink">{formatUsd(window.amount)}</span> paid across{" "}
          <span className="tabular text-ink">{formatInt(window.count)}</span> payouts to{" "}
          <span className="tabular text-ink">{formatInt(window.wallets)}</span> wallets
          {window.largest && (
            <>
              {" "}
              · largest single payout <span className="tabular text-ink">{formatUsd(window.largest.amount)}</span>
            </>
          )}
          .
        </p>

        <LeaderboardPodium rows={rows} period={period} />

        <nav aria-label="Leaderboard period" className="mt-8 grid grid-cols-4 border border-line sm:flex">
          {TABS.map((t) => (
            <Link
              key={t.period}
              href={t.href}
              aria-current={t.period === period ? "page" : undefined}
              aria-label={PERIOD_LABEL[t.period]}
              className={cn(
                "inline-flex min-h-11 items-center justify-center border-r border-line px-2 py-2.5 font-mono text-[13px] tracking-[0.04em] whitespace-nowrap uppercase last:border-r-0 sm:justify-start sm:px-4",
                t.period === period ? "bg-ink text-background" : "bg-background text-sub hover:text-ink",
              )}
            >
              {/* Phones: one row of short labels. sm and up: unchanged. */}
              <span className="sm:hidden">{t.short}</span>
              <span className="hidden sm:inline">{PERIOD_LABEL[t.period]}</span>
            </Link>
          ))}
        </nav>

        {rows.length === 0 ? (
          <p className="mt-8 border border-dashed border-line px-6 py-14 text-center text-sub">No payouts in this window yet.</p>
        ) : (
          <LeaderboardTable
            rows={rows}
            caption={`Top Vest payout recipients, ${PERIOD_LABEL[period].toLowerCase()}`}
            periodTotal={window.amount}
          />
        )}

        <div className="mt-12 mb-4">
          <ReferralPanel placement="leaderboard" title="Get on the next leaderboard" />
        </div>
      </div>
    </>
  );
}
