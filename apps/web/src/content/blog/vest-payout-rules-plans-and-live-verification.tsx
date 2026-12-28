import Link from "next/link";
import { Callout, DataTable, Figure, H2, KeyTakeaways, Sources, StatCards } from "@/components/articles/blocks";
import { BarCompare, StepFlow, Timeline } from "@/components/articles/graphics";
import { InlineCta } from "@/components/content/inline-cta";
import { LiveStatsCallout } from "@/components/content/live-stats-callout";
import { VEST_SOURCES } from "@/lib/content/vest-facts";

const NOTICES = "https://docs.vestmarkets.com/platform/exchange-notices";
const PAYOUT_BALANCE = "https://docs.vestmarkets.com/vest-capital/payout-balance";

export default function VestRulesPlansVerification() {
  return (
    <>
      <p>
        Vest Capital has changed a lot since early November: new account sizes, a new way to build evaluation
        accounts, a new Payouts page, and new wallets that send payouts. If you bought an account a few weeks ago, or
        you&apos;re comparing Vest with another firm, some of what you read then is out of date. This article walks
        through the current plans, the payout rules, and how to check Vest payouts on-chain. Every fact below comes
        from Vest&apos;s own docs and notices, checked on December 28, 2026.
      </p>

      <KeyTakeaways
        items={[
          <>
            Evaluation accounts are now built in a Customizer: pick a size from $1,000 to $100,000, a 5–20% profit
            target, 6–8% Max. Drawdown and a 70–95% profit split.
          </>,
          <>
            Hard-breach Daily Loss Limit accounts are no longer sold in the Customizer. Accounts bought with one before
            November 23, 2026 keep their rules.
          </>,
          <>
            Since December 20, profit you request goes to a separate <strong>Payout Balance</strong>, and
            &ldquo;Claim&rdquo; is now called &ldquo;Request Payout&rdquo;.
          </>,
          <>
            Since December 23, Payout Balance withdrawals are sent from <strong>new payout wallets</strong> on Base and
            Arbitrum One.
          </>,
        ]}
      />

      <H2>What changed at Vest this autumn</H2>
      <Figure label="Timeline" caption={<>Source: Vest Exchange Notices and Vest Capital docs, checked December 28, 2026.</>}>
        <Timeline
          items={[
            {
              date: "Nov 16, 2026",
              title: "FX leverage raised to 100x",
              body: "Maximum leverage on Funded Accounts for FX markets went from 75x to 100x.",
            },
            {
              date: "Nov 23, 2026",
              title: "Customizer changes and new sizes",
              tone: "rule",
              body: "Hard-breach Daily Loss Limit accounts left the Customizer, Personal Limits (soft breach) arrived on every account, and $1,000 and $2,500 sizes were added for Instant and 1-Step accounts. For a limited time, creator codes gave double their discount on Evaluation accounts.",
            },
            {
              date: "Dec 20, 2026",
              title: "New Payouts page and Payout Balance",
              tone: "payout",
              body: "Requested profit now lands in a Payout Balance kept apart from the Trading Balance. “Claim” became “Request Payout”.",
            },
            {
              date: "Dec 23, 2026",
              title: "New payout wallets",
              tone: "payout",
              body: "Payout Balance withdrawals are now sent from new wallets on Base and Arbitrum One.",
            },
            {
              date: "Dec 28, 2026",
              title: "New Year trading hours",
              tone: "offer",
              body: "Non-crypto markets close at 5:00 PM ET on Dec 31 and stay closed on Jan 1. Crypto trades 24/7.",
            },
          ]}
        />
      </Figure>

      <H2>The two ways to get funded</H2>
      <p>
        There are still two paths into the Funded Phase. An <strong>Instant Account</strong> starts in the Funded Phase
        as soon as payment clears. An <strong>Evaluation</strong> account has to hit a profit target first. Both use the
        same platform and the same fixed Max. Drawdown.
      </p>
      <DataTable
        head={["", "Evaluation (Customizer 1-Step)", "Instant Account"]}
        highlightColumn={2}
        rows={[
          ["Path to Funded Phase", "Pass the Evaluation Phase", "Funded from purchase"],
          ["Sizes", "$1,000 – $100,000 (seven sizes)", "$500 – $100,000 (eight sizes)"],
          ["Profit target", "5%, 10%, 15% or 20%", "None"],
          ["Max. Drawdown", "6%, 7% or 8%, chosen at purchase", "Equal to your payment: 2% on $500, 4% on other sizes"],
          ["Profit split", "70%, 80%, 90% or 95%", "95% flat"],
          ["Hard-breach Daily Loss Limit", "Only on accounts bought with one before Nov 23", "No"],
        ]}
      />
      <p>
        Evaluation prices depend on the combination you pick. A lower target, a wider drawdown or a higher split each
        raise the price. Vest&apos;s docs list example builds at list price, before any code:
      </p>
      <DataTable
        head={["Example build", "$1,000", "$5,000", "$25,000", "$100,000"]}
        rows={[
          ["20% target, 6% drawdown, 70% split (lowest)", "$13", "$55", "$270", "$1,110"],
          ["10% target, 6% drawdown, 80% split", "$22", "$90", "$430", "$1,790"],
          ["5% target, 8% drawdown, 95% split (highest)", "$65", "$260", "$1,260", "$5,200"],
        ]}
      />
      <Figure label="Instant Account prices" caption="Instant Account one-time payment by capital size. The payment equals the Max. Drawdown. Source: Vest account tiers.">
        <BarCompare
          rows={[
            { label: "$500 capital", value: 10, display: "$10", highlight: true },
            { label: "$1,000 capital", value: 40, display: "$40", highlight: true },
            { label: "$2,500 capital", value: 100, display: "$100", highlight: true },
            { label: "$5,000 capital", value: 200, display: "$200", highlight: true },
            { label: "$10,000 capital", value: 400, display: "$400", highlight: true },
            { label: "$25,000 capital", value: 1000, display: "$1,000", highlight: true },
            { label: "$50,000 capital", value: 2000, display: "$2,000", highlight: true },
            { label: "$100,000 capital", value: 4000, display: "$4,000", highlight: true },
          ]}
        />
      </Figure>
      <Callout tone="info" title="Also worth knowing">
        <p>
          $100,000 accounts need a completed profile. 2-Step accounts are not in the Customizer right now and return in
          limited quantities through Vest Experimental; accounts already bought as 2-Step keep their rules. You can hold
          up to 10 Funded Phase accounts.
        </p>
      </Callout>

      <H2>Loss limits after November 23</H2>
      <p>
        Every Funded Account has a <strong>Max. Drawdown</strong>: a fixed floor set when the account is created. It
        never moves up with profits or down with losses, and it is checked against account equity, including unrealized
        PnL. If equity drops below it, the account closes immediately and permanently.
      </p>
      <p>
        The hard-breach <strong>Daily Loss Limit</strong> now applies only to accounts bought with one before November
        23, 2026, and to Vest Experimental accounts that include one. On those accounts the daily floor resets at 20:00
        ET. Instead, every account can use optional <strong>Personal Limits</strong>: a daily loss limit, a daily profit
        target, or both, that you set yourself. When one is hit, positions on open markets are closed, but the account
        stays open.
      </p>
      <Callout>
        <p>
          A Personal Limit is a soft brake, not a rule that fails the account. It also doesn&apos;t guarantee a fill at
          your exact level: Vest says prices can move past it before positions close. Max. Drawdown still applies
          underneath it.
        </p>
      </Callout>

      <H2>How a Vest payout moves now</H2>
      <Figure label="Payout flow since Dec 20, 2026" caption="Sources: Vest “Claiming Profit” and “Payout Balance” docs.">
        <StepFlow
          steps={[
            { title: "Close positions", body: "Profit can be requested only when the account has no open positions or orders." },
            { title: "Request Payout", body: "Formerly “Claim”. Minimum $1 of your share. Can't be cancelled once submitted.", note: "Usually ~24 h" },
            { title: "Payout Balance", body: "Your share, after the split, is credited here, separate from your Trading Balance." },
            { title: "Use it", body: "Withdraw USDC to your wallet on Base or Arbitrum One, move it to your Trading Balance, or buy an account.", note: "Withdrawals: 24 h" },
          ]}
        />
      </Figure>
      <StatCards
        stats={[
          { value: "$1", label: "Minimum payout request", note: "No maximum, no cap on frequency" },
          { value: "95%", label: "Instant Account profit split", note: "Evaluation: 70–95%, set at purchase" },
          { value: "150,000", label: "USDC max per withdrawal", note: "Minimum 1 USDC" },
        ]}
      />
      <Callout>
        <p>
          On December 19–20, some Trading Balances that held only earlier payouts were moved into the Payout Balance.
          If your Trading Balance suddenly showed $0, Vest says nothing was lost: check your Payout Balance on the
          Payouts page.
        </p>
        <p>
          Larger payout requests can go through a manual review and take longer than 24 hours. A request marked
          &ldquo;Refunded&rdquo; or &ldquo;Failed&rdquo; means the profit went back to the Funded Account.
        </p>
      </Callout>

      <InlineCta placement="blog-inline" />

      <H2>Verifying payouts after the wallet change</H2>
      <p>
        Vest payouts settle as USDC transfers on public blockchains, which is why they can be checked independently.
        On December 23, 2026, Vest announced that withdrawals from the Payout Balance are sent from new wallets:
      </p>
      <DataTable
        head={["Network", "Previous payout wallet", "New payout wallet (since Dec 23)"]}
        highlightColumn={2}
        rows={[
          ["Base", <code key="b1">0x55133c825603E6A5b9E911ABAb23e75Dc3Bb07aF</code>, <code key="b2">0x8b87eF14670FFab5b8cc355E47F43d684D60e95b</code>],
          ["Arbitrum One", <code key="a1">0xB2F86eAE1197032Fa85389cc6c0F3b06B58Dd1Ea</code>, <code key="a2">0x94512B759cacE51b31cB252D112bf943a3Fb36E2</code>],
        ]}
      />
      <p>
        Vest says the previous wallets no longer send Payout Balance withdrawals, but withdrawals from the Trading
        Balance still come from them. So when you verify a payout on BaseScan or Arbiscan, check the sender against{" "}
        <em>both</em> sets of addresses. A transfer from the new wallet is still a Vest payout.
      </p>
      <Callout tone="update" title="What this means for VestPayouts">
        <p>
          As of December 28, 2026, VestPayouts indexes USDC transfers from the previous payout
          contracts, the ones listed on our <Link href="/methodology">methodology</Link> page. If a recent payout is
          missing from the feed, it may have been sent from one of the new wallets; you can still check it on the block
          explorer.
        </p>
      </Callout>
      <LiveStatsCallout />
      <p>
        For the step-by-step check, see <Link href="/blog/vest-payout-proof">how to verify a Vest payout on-chain</Link>.
      </p>

      <H2>Holiday hours to know</H2>
      <p>
        Crypto markets trade 24/7, but index, energy, metals and FX markets close at 5:00 PM ET on Thursday, December
        31 and stay closed on Friday, January 1. Single stocks close at 8:00 PM ET on December 31. On December 31 the
        Temporary Leverage Limit on Vest Capital accounts starts at 4:10 PM ET. Positions left open into a closure
        can&apos;t be managed until the market reopens, and Max. Drawdown is still checked on equity.
      </p>

      <InlineCta placement="blog" />

      <Sources
        checked="December 28, 2026"
        items={[
          { label: "Vest Capital: Account Tiers", href: VEST_SOURCES.tiers },
          { label: "Vest Capital: Overview", href: VEST_SOURCES.capital },
          { label: "Vest Capital: Loss Limits", href: VEST_SOURCES.lossLimits },
          { label: "Vest Capital: Claiming Profit", href: VEST_SOURCES.claim },
          { label: "Vest Capital: Payout Balance", href: PAYOUT_BALANCE },
          { label: "Vest Exchange Notices", href: NOTICES },
        ]}
      />
    </>
  );
}
