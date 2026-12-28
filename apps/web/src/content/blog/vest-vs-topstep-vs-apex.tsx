import Link from "next/link";
import { Callout, DataTable, Figure, H2, KeyTakeaways, Sources, StatCards } from "@/components/articles/blocks";
import { BarCompare, DrawdownDiagram } from "@/components/articles/graphics";
import { InlineCta } from "@/components/content/inline-cta";
import { VEST_SOURCES } from "@/lib/content/vest-facts";

const TOPSTEP_PAYOUT = "https://help.topstep.com/en/articles/8284233-topstep-payout-policy";
const TOPSTEP_MLL = "https://help.topstep.com/en/articles/8284204-what-is-the-maximum-loss-limit";
const TOPSTEP_CONSISTENCY = "https://help.topstep.com/en/articles/8284208-consistency-at-topstep";
const APEX_PAYOUTS = "https://apextraderfunding.com/help-center/eod-trailing-drawdown-accounts/eod-payouts/";
const APEX_PA = "https://apextraderfunding.com/help-center/eod-trailing-drawdown-accounts/eod-performance-accounts-pa/";

export default function VestVsTopstepVsApex() {
  return (
    <>
      <p>
        Vest, Topstep and Apex all let you trade a firm&apos;s capital and keep a share of the profit, but they get you
        there in different ways and pay out under different rules. This comparison sticks to what each firm publishes
        about its account model, drawdown, and payout rules. For Apex we use its End-of-Day (EOD) Performance Account
        rules. All figures were checked on each firm&apos;s own site on December 28, 2026.
      </p>

      <KeyTakeaways
        items={[
          <>
            <strong>Vest</strong> sells Instant Accounts that start funded, and evaluation accounts. Its Max. Drawdown
            is a static floor, and payouts can be requested on demand with a $1 minimum.
          </>,
          <>
            <strong>Topstep</strong> is an evaluation model (Trading Combine → Express Funded Account). Its Maximum
            Loss Limit trails your end-of-day balance, and Express Funded payouts are capped per request.
          </>,
          <>
            <strong>Apex</strong> EOD accounts need 5 qualifying trading days per payout, apply a 50% consistency rule,
            and allow at most 6 payouts per Performance Account.
          </>,
        ]}
      />

      <H2>Three different models</H2>
      <div className="prose-table not-prose my-6 grid gap-px border border-line bg-line md:grid-cols-3">
        {[
          {
            name: "Vest",
            model: "Instant or evaluation",
            body: "Instant Accounts are in the Funded Phase from purchase. Evaluation accounts are a configurable 1-Step. Markets are perpetuals on crypto, equities, indices, commodities and FX.",
          },
          {
            name: "Topstep",
            model: "Evaluation first",
            body: "Pass a Trading Combine to reach an Express Funded Account, with a Live Funded Account as the later goal. Express Funded Accounts have two payout paths: Standard and Consistency.",
          },
          {
            name: "Apex",
            model: "Evaluation first",
            body: "Pass an evaluation to receive a Performance Account, which Apex describes as simulated funded. Offered with EOD trailing drawdown or intraday trailing drawdown.",
          },
        ].map((c) => (
          <div key={c.name} className="bg-background p-5">
            <p className="meta text-signal">{c.model}</p>
            <p className="mt-2 text-xl font-medium text-ink">{c.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-sub">{c.body}</p>
          </div>
        ))}
      </div>

      <H2>Side by side</H2>
      <DataTable
        head={["", "Vest", "Topstep (Express Funded)", "Apex (EOD Performance Account)"]}
        highlightColumn={1}
        rows={[
          ["Skip the evaluation?", "Yes, Instant Accounts from $10", "No, pass the Trading Combine", "No, pass an evaluation"],
          [
            "Drawdown",
            "Static Max. Drawdown, fixed at start",
            "Trailing Maximum Loss Limit, follows end-of-day balance and locks at the starting balance",
            "EOD trailing drawdown, calculated at market close and enforced intraday",
          ],
          ["Profit split", "95% Instant; 70–95% evaluation", "90/10", "100% of approved payouts"],
          [
            "When you can request",
            "On demand, no cap on frequency",
            "Standard: 5 winning days of $150+; Consistency: 3 trading days",
            "After 5 qualifying trading days; up to weekly",
          ],
          ["Minimum payout", "$1 of your share", "$125", "$500"],
          [
            "Payout caps",
            "No maximum",
            "50% of balance up to $2,000–$6,000 per request, by size and path",
            "Per-payout maximums, and at most 6 payouts per account",
          ],
          ["Consistency rule", "None listed in Vest's payout rules", "40% on the Consistency path", "50%"],
          ["Payout rail", "USDC on Base or Arbitrum One, publicly verifiable", "Requested from the Topstep dashboard", "Requested from the Apex dashboard"],
        ]}
      />
      <p className="text-sm text-sub">
        Topstep notes that traders who joined its new dashboard before January 12, 2026 receive 100% of their first
        $10,000 in lifetime profits before the 90/10 split applies.
      </p>

      <H2>Drawdown: static vs trailing</H2>
      <p>
        Drawdown type matters more than the headline number. Vest&apos;s Max. Drawdown is set once from your starting
        capital and never moves, so profits you build up become extra room. Topstep&apos;s Maximum Loss Limit rises as
        your end-of-day balance grows and never moves down; on an Express Funded Account it locks once it reaches $0.
        Apex&apos;s EOD drawdown is recalculated once per day at market close but enforced during the day.
      </p>
      <Figure
        label="How the floors behave"
        caption="Illustration of the mechanic on a made-up equity path. It is not real account data. With a static floor, gains add room; with a trailing floor, the floor follows the balance up."
      >
        <DrawdownDiagram />
      </Figure>
      <DataTable
        head={["Firm and account", "Loss allowance", "Type"]}
        rows={[
          ["Vest Instant, $500", "$10 (2%)", "Static"],
          ["Vest Instant, $5,000–$50,000", "4% of capital", "Static"],
          ["Vest Evaluation", "6%, 7% or 8% of capital", "Static"],
          ["Topstep $50K / $100K / $150K", "$2,000 / $3,000 / $4,500", "Trailing (EOD), unless the account says static"],
          ["Apex EOD PA $25K / $50K / $100K / $150K", "$1,000 / $2,000 / $3,000 / $4,000", "EOD trailing"],
        ]}
      />
      <Callout>
        <p>
          Vest Instant Accounts have tight room: the Max. Drawdown equals the fee, 2–4% of capital. Evaluation accounts
          get 6–8%, closer to the dollar room on a Topstep or Apex account of similar size. Compare the drawdown in
          dollars, not just the account label.
        </p>
      </Callout>

      <H2>Getting paid</H2>
      <p>
        Vest lets you request a payout whenever you&apos;re up, as long as the account has no open positions or orders
        and your share is at least $1. Requests are usually credited to your Payout Balance within 24 hours, and there
        is no maximum and no cap on how often you request.
      </p>
      <p>
        Topstep Express Funded payouts depend on the path. Standard needs 5 winning days of $150+ net P&amp;L.
        Consistency needs 3 trading days with at least one trade each and the 40% consistency objective. Each request
        can be up to 50% of the account balance, capped by account size. Apex EOD payouts need 5 trading days that each
        meet a minimum daily profit, a $500 minimum, and the balance must stay above a safety net.
      </p>
      <Figure label="Minimum payout request" caption="Minimum amount per payout request. Sources: Vest Claiming Profit, Topstep Payout Policy, Apex EOD Payouts.">
        <BarCompare
          rows={[
            { label: "Vest", value: 1, display: "$1", highlight: true },
            { label: "Topstep", value: 125, display: "$125" },
            { label: "Apex EOD", value: 500, display: "$500" },
          ]}
        />
      </Figure>
      <StatCards
        stats={[
          { value: "6", label: "Maximum payouts per Apex EOD Performance Account", note: "Then the account is closed" },
          { value: "50%", label: "Share of balance per Topstep XFA request, before the cap", note: "Topstep Payout Policy" },
          { value: "24 h", label: "Usual Vest payout request processing", note: "Larger amounts may be reviewed manually" },
        ]}
      />
      <DataTable
        head={["Apex EOD max payout", "$25K", "$50K", "$100K", "$150K"]}
        rows={[
          ["Payout 1", "$1,000", "$1,500", "$2,000", "$2,500"],
          ["Payout 3", "$1,000", "$2,000", "$2,500", "$3,000"],
          ["Payout 6", "$1,000", "$3,000", "$4,000", "$5,000"],
        ]}
      />

      <InlineCta placement="compare" />

      <H2>Consistency rules</H2>
      <p>
        A consistency rule limits how much of your profit can come from one day. On Topstep&apos;s Consistency path,
        your largest day can&apos;t exceed 40% of total net profit. Apex&apos;s 50% rule says no single profitable day
        may account for 50% or more of total profit since your last approved payout. Vest&apos;s published payout
        requirements don&apos;t list a consistency rule.
      </p>
      <Callout tone="info" title="Example">
        <p>
          Under a 40% rule, a $2,000 best day means you need at least $5,000 of total net profit before a payout
          ($2,000 ÷ 0.4). Topstep uses this same example in its payout policy.
        </p>
      </Callout>

      <H2>Which fits you</H2>
      <ul>
        <li>
          <strong>You want to start funded now and withdraw small amounts often:</strong> Vest Instant Accounts skip the
          evaluation and have a $1 minimum, but the drawdown room is small.
        </li>
        <li>
          <strong>You want a futures evaluation with a trailing loss limit:</strong> Topstep and Apex both use
          evaluations and trailing drawdowns, with payout conditions based on trading days.
        </li>
        <li>
          <strong>You care about checking payouts yourself:</strong> Vest pays in USDC on public chains. See{" "}
          <Link href="/blog/vest-payout-proof">how to verify a Vest payout</Link> and the{" "}
          <Link href="/payouts">live payout feed</Link>.
        </li>
      </ul>
      <p>
        For the fine print behind these rules, read{" "}
        <Link href="/blog/prop-firm-payout-fine-print">prop firm payout fine print traders often miss</Link>.
      </p>

      <InlineCta placement="blog" />

      <Sources
        checked="December 28, 2026"
        items={[
          { label: "Vest Capital: Overview", href: VEST_SOURCES.capital },
          { label: "Vest Capital: Account Tiers", href: VEST_SOURCES.tiers },
          { label: "Vest Capital: Loss Limits", href: VEST_SOURCES.lossLimits },
          { label: "Vest Capital: Claiming Profit", href: VEST_SOURCES.claim },
          { label: "Topstep Payout Policy", href: TOPSTEP_PAYOUT },
          { label: "Topstep: What is the Maximum Loss Limit?", href: TOPSTEP_MLL },
          { label: "Topstep: Consistency at Topstep", href: TOPSTEP_CONSISTENCY },
          { label: "Apex Trader Funding: EOD Payouts", href: APEX_PAYOUTS },
          { label: "Apex Trader Funding: EOD Performance Accounts", href: APEX_PA },
        ]}
      />
    </>
  );
}
