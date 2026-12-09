"use client";

import Link from "next/link";
import { Trophy } from "lucide-react";
import { SocialLinks } from "@/components/social/social-links";
import { VerifiedMark } from "@/components/social/verified-mark";
import { ClaimDialog } from "@/components/wallet/claim-wallet";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowIcon } from "@/components/ui/split-cta";
import { formatDate, formatInt, formatUsd, shortAddress } from "@/lib/format";
import { pageBounds } from "@/lib/paging";
import type { LeaderboardRow } from "@/lib/payouts/types";
import { cn } from "@/lib/utils";

/** Ranks 1-3: trophy color, row tint and left accent. Ranks 4-10 share a lighter highlight. */
const MEDALS = [
  { label: "1st place", text: "text-gold", row: "bg-gold/[0.07] shadow-[inset_3px_0_0_var(--gold)]" },
  { label: "2nd place", text: "text-silver", row: "bg-silver/[0.07] shadow-[inset_3px_0_0_var(--silver)]" },
  { label: "3rd place", text: "text-bronze", row: "bg-bronze/[0.07] shadow-[inset_3px_0_0_var(--bronze)]" },
] as const;
const TOP = 10;
const PAGE_SIZE = 50;

const NAV_BUTTON =
  "arrow-cta hover:border-ink hover:bg-ink hover:text-background focus-visible:border-ink focus-visible:bg-ink focus-visible:text-background";

function Rank({ rank }: { rank: number }) {
  const medal = MEDALS[rank - 1];
  if (medal) {
    return (
      <span className={cn("inline-flex items-center gap-1.5 font-mono font-semibold", medal.text)}>
        <Trophy className="size-4" strokeWidth={2.25} aria-hidden="true" />
        <span aria-hidden="true">{rank}</span>
        <span className="sr-only">{medal.label}</span>
      </span>
    );
  }
  return <span className={cn("font-mono", rank <= TOP ? "font-medium text-ink" : "text-sub")}>{rank}</span>;
}

/** Right of the address: the owner's socials once claimed, otherwise a way to claim it. */
function TraderSocials({ wallet, row, onClaim }: { wallet: string; row: LeaderboardRow; onClaim: (wallet: string) => void }) {
  // Claimed: the checkmark sits on the address; show socials if any were added.
  if (row.claimed) return <SocialLinks socials={row.socials} compact />;
  return (
    <button
      type="button"
      onClick={() => onClaim(wallet)}
      className="inline-flex items-center border border-line px-2 py-0.5 font-mono text-[11px] tracking-[0.04em] whitespace-nowrap text-sub uppercase hover:border-ink hover:text-ink"
    >
      Claim wallet
      <span className="sr-only"> {shortAddress(wallet, 6)}</span>
    </button>
  );
}

/** The ranked table, paged client-side over rows the server already loaded (up to 500). */
export function LeaderboardTable({ rows, caption }: { rows: LeaderboardRow[]; caption: string }) {
  const [requested, setPage] = useState(1);
  const [claimFor, setClaimFor] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const { page, pages, start, end } = pageBounds(rows.length, requested, PAGE_SIZE);
  const visible = rows.slice(start, end);

  const goTo = (p: number) => {
    setPage(p);
    topRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  };

  return (
    <div ref={topRef} className="scroll-mt-20">
      <div className="min-w-0 max-w-full overflow-x-auto border border-t-0 border-line bg-background">
        <table className="w-full min-w-[760px] text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="border-b border-line bg-paper font-mono text-[12px] tracking-[0.04em] text-sub uppercase">
            <tr>
              <th className="px-4 py-3 font-medium">#</th>
              <th className="px-4 py-3 font-medium">Trader</th>
              <th className="px-4 py-3 text-right font-medium">Total received</th>
              <th className="px-4 py-3 text-right font-medium">Payouts</th>
              <th className="px-4 py-3 text-right font-medium">Largest</th>
              <th className="px-4 py-3 text-right font-medium">Last paid</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {visible.map((r, j) => {
              const i = start + j;
              return (
                <tr
                  key={r.key}
                  className={cn(
                    "reveal-row hover:bg-paper",
                    MEDALS[i]?.row,
                    i >= MEDALS.length && i < TOP && "bg-paper/50",
                    // Heavier rule under the top 10.
                    i === TOP - 1 && rows.length > TOP && "border-b-2 border-b-line",
                  )}
                  style={{ "--i": j } as React.CSSProperties}
                >
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Rank rank={i + 1} />
                  </td>
                  <td className="px-4 py-3">
                    {r.wallet ? (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <Link href={`/wallets/${r.wallet}`} className="font-mono whitespace-nowrap text-ink hover:text-signal">
                          {r.label && <span className="mr-2 font-sans font-medium">{r.label}</span>}
                          {shortAddress(r.wallet, 6)}
                          {r.claimed && <VerifiedMark className="ml-1.5" />}
                        </Link>
                        <TraderSocials wallet={r.wallet} row={r} onClaim={setClaimFor} />
                      </div>
                    ) : (
                      <span className="text-ink">{r.label ?? "Unknown trader"}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-medium text-green">{formatUsd(r.total, true)}</td>
                  <td className="px-4 py-3 text-right font-mono text-ink">{formatInt(r.count)}</td>
                  <td className="px-4 py-3 text-right font-mono text-ink">{formatUsd(r.largest, true)}</td>
                  <td className="px-4 py-3 text-right text-sub">{formatDate(r.lastPaidAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <nav aria-label="Leaderboard pages" className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button variant="outline" className={NAV_BUTTON} disabled={page <= 1} onClick={() => goTo(page - 1)}>
            <ArrowIcon className="arrow-cta-icon-prev">←</ArrowIcon>
            Higher
          </Button>
          <p className="font-mono text-[13px] text-sub" aria-live="polite">
            Ranks {formatInt(start + 1)}–{formatInt(end)} of {formatInt(rows.length)}
          </p>
          <Button variant="outline" className={NAV_BUTTON} disabled={page >= pages} onClick={() => goTo(page + 1)}>
            Lower
            <ArrowIcon />
          </Button>
        </nav>
      )}

      <ClaimDialog wallet={claimFor} onClose={() => setClaimFor(null)} />
    </div>
  );
}
