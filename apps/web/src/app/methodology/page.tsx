import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { CHAINS, PAYOUT_EVENT_TOPIC, VEST_PAYOUT_RELAYER, VEST_PAYOUT_WALLET_SENDER } from "@/lib/payouts/chains";
import { getCoverage } from "@/lib/payouts/repository";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Methodology — How VestPayouts Tracks Vest Payouts",
  description:
    "How VestPayouts collects Vest payouts: the Base and Arbitrum contracts we read, what a row does and does not prove, sample data, and manual imports.",
  path: "/methodology",
  keywords: ["Vest payout data", "Vest payout contract", "how VestPayouts works"],
});

export default async function MethodologyPage() {
  const coverage = await getCoverage();
  return (
    <div className="mx-auto max-w-3xl px-6 pt-8 pb-16 md:px-14 md:pb-24">
      <Breadcrumbs items={[{ name: "Methodology", path: "/methodology" }]} />
      <h1 className="mt-5 max-w-full text-[clamp(1.75rem,8vw,2.25rem)] leading-[0.96] font-medium tracking-[-0.035em] text-ink md:text-[56px]">How the numbers are made</h1>
      <article className="prose-tape">
        <p>
          VestPayouts does not scrape Vest&apos;s website and does not take payout screenshots as evidence. A row marked on-chain is a USDC transfer we read from a public blockchain.
        </p>
        <h2>Where the data comes from</h2>
        <p>
          Since December 23, 2026, Vest sends payouts from a dedicated payout wallet on each chain, submitted by{" "}
          <code>{VEST_PAYOUT_WALLET_SENDER}</code> (see Vest&apos;s{" "}
          <a href="https://docs.vestmarkets.com/platform/exchange-notices" target="_blank" rel="noopener nofollow">
            exchange notices
          </a>
          ). We count each USDC transfer from that wallet to a trader&apos;s wallet. Payouts the wallet sends back into a Vest account are not counted, because no USDC leaves Vest.
        </p>
        <p>
          Before that, every withdrawal came from Vest&apos;s original payout contract, submitted by <code>{VEST_PAYOUT_RELAYER}</code>. Each one emits an event (topic <code>{PAYOUT_EVENT_TOPIC.slice(0, 10)}…</code>) carrying the recipient, the token, the amount, and the time the withdrawal was requested inside Vest. We keep the event only when the token is native USDC. The contract still sends Trading Balance withdrawals.
        </p>
        <div className="prose-table">
          <table>
            <thead>
              <tr>
                <th>Chain</th>
                <th>Payout wallet</th>
                <th>Original payout contract</th>
                <th>USDC</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(CHAINS).map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>
                    <a href={`${c.explorer}/address/${c.payoutWallet}`} target="_blank" rel="noopener nofollow">
                      <code>{c.payoutWallet}</code>
                    </a>
                  </td>
                  <td>
                    <a href={`${c.explorer}/address/${c.payoutContract}`} target="_blank" rel="noopener nofollow">
                      <code>{c.payoutContract}</code>
                    </a>
                  </td>
                  <td>
                    <code>{c.usdc}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          New blocks are checked continuously. Each payout is stored once per transaction and event, so a payout is never counted twice, and a trader name attached to it is never overwritten.
        </p>
        {coverage.length > 0 && (
          <>
            <h2>Current coverage</h2>
            <div className="prose-table">
              <table>
                <thead>
                  <tr>
                    <th>Chain</th>
                    <th>Blocks scanned</th>
                    <th>Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {coverage.map((c) => (
                    <tr key={c.chain}>
                      <td>{CHAINS[c.chain].name}</td>
                      <td>
                        {c.fromBlock.toLocaleString()} → {c.lastBlock.toLocaleString()}
                      </td>
                      <td>{formatDate(Date.parse(c.updatedAt), true)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        <h2>What a row proves</h2>
        <p>
          An on-chain row proves that Vest&apos;s payout contract sent that much USDC to that wallet in that transaction. It does not prove who owns the wallet. It also does not, by itself, prove the money was profit from a Vest Capital funded account. Claim Profit moves funds inside Vest first. The withdrawal that follows looks the same on-chain as a withdrawal of an ordinary exchange balance, because both leave the Primary Account through the same contract. We label the feed &ldquo;Vest payouts&rdquo; for that reason: real USDC leaving Vest, not a filtered subset of prop-firm profit.
        </p>
        <h2>Other sources</h2>
        <ul>
          <li>
            <strong>Manual rows</strong> are payouts someone reported, with an optional link to a public post. They are badged &ldquo;Reported&rdquo; until a transaction hash matches an on-chain row, in which case we attach the name and the link to that row instead of keeping two.
          </li>
          <li>
            <strong>Sample rows</strong> are fake placeholders. They are badged &ldquo;Sample&rdquo;, excluded from search engines, and the database hides them as soon as any real published payout exists. They exist so the site is usable before real data has loaded.
          </li>
        </ul>
        <h2>Spot a mistake?</h2>
        <p>
          Questions about a specific number: start at the <Link href="/payouts">payout list</Link> and open the transaction. If the explorer disagrees with us, the explorer is right and we want to know.
        </p>
      </article>
    </div>
  );
}
