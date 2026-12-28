import Link from "next/link";
import { Callout, DataTable, Figure, H2, KeyTakeaways, Sources } from "@/components/articles/blocks";
import { ConsistencyDiagram, DrawdownDiagram, Timeline } from "@/components/articles/graphics";
import { InlineCta } from "@/components/content/inline-cta";
import { VEST_SOURCES } from "@/lib/content/vest-facts";

const NOTICES = "https://docs.vestmarkets.com/platform/exchange-notices";
const TOPSTEP_PAYOUT = "https://help.topstep.com/en/articles/8284233-topstep-payout-policy";
const TOPSTEP_MLL = "https://help.topstep.com/en/articles/8284204-what-is-the-maximum-loss-limit";
const TOPSTEP_CONSISTENCY = "https://help.topstep.com/en/articles/8284208-consistency-at-topstep";
const APEX_PAYOUTS = "https://apextraderfunding.com/help-center/eod-trailing-drawdown-accounts/eod-payouts/";
const APEX_PA = "https://apextraderfunding.com/help-center/eod-trailing-drawdown-accounts/eod-performance-accounts-pa/";

export default function PropFirmPayoutFinePrint() {
  return (
    <>
      <p>
        Most payout problems at prop firms aren&apos;t about whether the firm pays. They come from a rule the trader
        didn&apos;t read closely: a consistency percentage, a drawdown that follows the balance up, a day that
        didn&apos;t count, or a rule that changed after purchase. Here are seven pieces of fine print, each with a real
        example from rules published by Vest, Topstep or Apex, checked on December 28, 2026.
      </p>

      <KeyTakeaways
        items={[
          "A consistency rule can mean more profit is needed before a payout, even if you're already up.",
          "A trailing drawdown rises with your balance; a static one doesn't. The same dollar amount behaves very differently.",
          "“Trading days” often means days that meet a minimum profit, not just days you traded.",
          "Payout caps, minimums and safety nets can hold back profit you have already earned.",
          "Rules and even payout wallets change. Check which version applies to your account.",
        ]}
      />

      <H2>1. Consistency rules can raise the bar</H2>
      <p>
        A consistency rule caps how much of your total profit can come from your best day. Topstep&apos;s Trading
        Combine uses a 55% Consistency Target: if your best day is more than 55% of your profit target, the target goes
        up. Its Express Funded Consistency path uses 40% for payouts. Apex EOD Performance Accounts use 50%, measured
        since your last approved payout.
      </p>
      <Figure label="Consistency maths" caption="Topstep's own example: with a 40% objective, a $2,000 best day requires at least $5,000 total net profit.">
        <ConsistencyDiagram bestDay={2000} limitPct={40} />
      </Figure>
      <Callout>
        <p>
          Topstep says losses don&apos;t reset your best day, and that you can&apos;t fix a Consistency Target increase
          by trading more in the same session. The extra profit has to come on a later trading day. Topstep also says
          55% is a hard line with no rounding and no buffer.
        </p>
      </Callout>

      <H2>2. Static, trailing and end-of-day drawdown</H2>
      <p>
        Two accounts can both advertise a &ldquo;$2,000 drawdown&rdquo; and behave completely differently.
      </p>
      <DataTable
        head={["Type", "How the floor moves", "Example"]}
        rows={[
          ["Static", "Fixed from the start. Profits add room.", "Vest Max. Drawdown: set at creation, never moves"],
          ["Trailing (end-of-day)", "Rises as the end-of-day balance grows, never falls", "Topstep Maximum Loss Limit, which locks at the starting balance"],
          ["EOD trailing, enforced intraday", "Recalculated at market close, but checked during the day", "Apex EOD Performance Accounts"],
        ]}
      />
      <Figure label="Static vs trailing" caption="Illustration on a made-up equity path, not real account data. After a run-up, the trailing floor sits much closer to equity than the static floor.">
        <DrawdownDiagram />
      </Figure>
      <Callout>
        <p>
          Drawdown is usually checked on equity, including open losses. Topstep says its limit is calculated on
          real-time unrealized P&amp;L, and Apex says the balance including unrealized PnL may never touch or fall below
          the EOD threshold. Vest checks account equity, unrealized PnL included, against its fixed floor.
        </p>
      </Callout>

      <H2>3. Not every trading day counts</H2>
      <p>
        Payout eligibility is often counted in qualifying days. On an Apex 50K EOD Performance Account, you need at
        least 5 separate trading days with $250 or more net profit each; smaller winning days don&apos;t count.
        Topstep&apos;s Standard path needs 5 winning days of $150+ net P&amp;L.
      </p>
      <Callout>
        <p>
          Topstep says the trading day on which you request a payout doesn&apos;t count toward your winning days for the
          next cycle. A request submitted after 5:00 PM CT belongs to the next trading day, and that day is the one
          excluded.
        </p>
      </Callout>

      <H2>4. Caps, minimums and safety nets</H2>
      <DataTable
        head={["Rule", "Vest", "Topstep (Express Funded)", "Apex (EOD PA)"]}
        highlightColumn={1}
        rows={[
          ["Minimum payout", "$1 of your share", "$125", "$500"],
          ["Cap per request", "None", "50% of balance, up to $2,000–$6,000 by size and path", "Maximum per payout number, e.g. $1,500 on a 50K for payout 1"],
          ["Limit on number of payouts", "None", "None stated per account", "6 per Performance Account, then it closes"],
          ["Balance that must stay in the account", "None stated", "MLL resets to $0 after each payout", "Safety net = drawdown limit + $100, for the life of the account"],
        ]}
      />
      <Callout>
        <p>
          Apex says only profit above the safety net can be requested, and the safety net stays for the lifetime of the
          account. It also warns that if your balance falls below the required threshold after you submit a request,
          the payout is denied automatically.
        </p>
      </Callout>

      <H2>5. A payout can change your risk limits</H2>
      <p>
        Taking money out can move a loss limit. On Vest accounts that still have a hard-breach Daily Loss Limit, a
        withdrawal lowers that day&apos;s floor by the full amount withdrawn. Topstep says that after each Express
        Funded payout, the Maximum Loss Limit resets to $0 permanently.
      </p>
      <Callout tone="warning">
        <p>
          Before requesting a payout, check whether it changes your drawdown or daily floor. On accounts where it does,
          withdrawing can leave less room than you expect for the next trade.
        </p>
      </Callout>

      <H2>6. Rules change, sometimes only for new accounts</H2>
      <Figure label="Vest rule changes, autumn 2026" caption="Source: Vest Exchange Notices.">
        <Timeline
          items={[
            {
              date: "Nov 23, 2026",
              title: "Hard-breach Daily Loss Limit removed from new Customizer accounts",
              body: "Accounts already bought with one keep their rules. Personal Limits (soft breach) became available on every account.",
            },
            {
              date: "Nov 23, 2026",
              title: "Limited-time creator code offer",
              tone: "offer",
              body: "For a limited time, creator codes gave double their discount on Evaluation accounts. Discounts on Instant accounts did not change.",
            },
            {
              date: "Dec 20, 2026",
              title: "Payout Balance introduced",
              tone: "payout",
              body: "“Claim” became “Request Payout”, and requested profit now goes to a separate Payout Balance.",
            },
          ]}
        />
      </Figure>
      <Callout>
        <p>
          When a firm changes a rule, older accounts may keep the old version. Vest says accounts bought with a
          hard-breach Daily Loss Limit before November 23 keep it. Topstep&apos;s 100% on the first $10,000 applies only
          to traders who joined its new dashboard before January 12, 2026. Check the rules for <em>your</em> account,
          not just the current sales page.
        </p>
        <p>
          Limited-time offers can end without much notice. Confirm any discount on the firm&apos;s checkout page before
          relying on it.
        </p>
      </Callout>

      <H2>7. Where the money lands can change too</H2>
      <p>
        On December 23, 2026, Vest announced new payout wallets for withdrawals from the Payout Balance:{" "}
        <code>0x8b87eF14670FFab5b8cc355E47F43d684D60e95b</code> on Base and{" "}
        <code>0x94512B759cacE51b31cB252D112bf943a3Fb36E2</code> on Arbitrum One. The previous wallets still send Trading
        Balance withdrawals. If you verify payouts on a block explorer using an older guide, a genuine payout from a new
        wallet could look unfamiliar.
      </p>
      <Callout tone="update" title="Also easy to miss">
        <p>
          A Vest payout request can&apos;t be cancelled once submitted, and you can only request when the account has no
          open positions or orders. Close everything first.
        </p>
      </Callout>

      <H2>A checklist before you buy</H2>
      <ul>
        <li>Is the drawdown static, trailing, or end-of-day? Is it checked on unrealized losses?</li>
        <li>Is there a consistency rule, and is it measured per payout cycle?</li>
        <li>What makes a trading day count toward a payout?</li>
        <li>What are the minimum, the cap per request, and any limit on the number of payouts?</li>
        <li>Does taking a payout change your loss limits?</li>
        <li>Which rule version applies to the account you&apos;re buying today?</li>
      </ul>
      <p>
        See how these rules compare across firms in{" "}
        <Link href="/blog/vest-vs-topstep-vs-apex">Vest vs Topstep vs Apex</Link>, or check real Vest payouts in the{" "}
        <Link href="/payouts">payout feed</Link>.
      </p>

      <InlineCta placement="blog-inline" />

      <Sources
        checked="December 28, 2026"
        items={[
          { label: "Vest Capital: Loss Limits", href: VEST_SOURCES.lossLimits },
          { label: "Vest Capital: Claiming Profit", href: VEST_SOURCES.claim },
          { label: "Vest Exchange Notices", href: NOTICES },
          { label: "Topstep: Consistency at Topstep", href: TOPSTEP_CONSISTENCY },
          { label: "Topstep Payout Policy", href: TOPSTEP_PAYOUT },
          { label: "Topstep: What is the Maximum Loss Limit?", href: TOPSTEP_MLL },
          { label: "Apex Trader Funding: EOD Payouts", href: APEX_PAYOUTS },
          { label: "Apex Trader Funding: EOD Performance Accounts", href: APEX_PA },
        ]}
      />
    </>
  );
}
