import Link from "next/link";
import { Callout, DataTable, Figure, H2, KeyTakeaways, Sources, StatCards } from "@/components/articles/blocks";
import { ConsistencyDiagram, Timeline } from "@/components/articles/graphics";
import { InlineCta } from "@/components/content/inline-cta";

const NOTICES = "https://docs.vestmarkets.com/platform/exchange-notices";
const TOPSTEP_PAYOUT = "https://help.topstep.com/en/articles/8284233-topstep-payout-policy";
const TOPSTEP_CALLUP = "https://help.topstep.com/en/articles/13747178-live-funded-account-call-up-and-call-down-process";
const TOPSTEP_LFA = "https://help.topstep.com/en/articles/10657969-live-funded-account-parameters";
const FTMO_RULES = "https://ftmo.com/en/futures/trading-objectives-and-rules/";
const FTMO_CONSISTENCY = "https://ftmo.com/en/futures/faq/ftr-how-does-your-consistency-rule-work/";
const FN_LIMITS =
  "https://helpfutures.fundednext.com/en/articles/14258130-what-are-the-minimum-and-maximum-withdrawal-amounts-for-each-available-withdrawal-method-in-fundednext-futures";
const TRADEIFY_GAUNTLET = "https://help.tradeify.co/en/?q=Growth+Gauntlet";

export default function December2026PayoutRuleChanges() {
  return (
    <>
      <p>
        December is a busy month for prop firm fine print. Several of the biggest firms changed how and when traders
        get paid, often in a help-center update rather than a big announcement. We went through the official pages of
        Topstep, FTMO, FundedNext, Tradeify and Vest on December 29, 2026 and pulled out the payout changes that matter
        most, in plain language.
      </p>

      <KeyTakeaways
        items={[
          "Topstep now lets called-up traders take a Final Payout instead of moving to Live, but every option closes the Express Funded Account.",
          "Topstep warns that a payout returned for wrong bank details may cost a $50 bank fee.",
          "FTMO Futures Sim-Funded accounts now use a consistency rule (40% or 50% depending on the plan) to decide when you can request a payout.",
          "FundedNext Futures limits each payout by method: crypto and card have caps, bank transfer has a $1,000 minimum.",
          "Tradeify replaced its Growth plan with the Growth Gauntlet for new purchases, with payouts every 3 days and a 5-payout maximum.",
        ]}
      />

      <StatCards
        stats={[
          { value: "3", label: "Topstep Call Up choices", note: "Live, Final Payout to Brokerage, or Final Payout Cash Out" },
          { value: "40–50%", label: "FTMO Futures funded consistency", note: "Best day vs profit since last payout" },
          { value: "$250", label: "FundedNext Futures minimum payout", note: "Method caps apply on top" },
        ]}
      />

      <H2>What changed in December</H2>
      <p>Here are the payout-related changes we could confirm on each firm&apos;s own pages, in date order.</p>
      <Figure label="December 2026 at a glance" caption="Changes confirmed on each firm's own help pages or notices, checked December 29, 2026.">
        <Timeline
          items={[
            {
              date: "Dec 17, 2026",
              title: "Topstep: choose your Call Up path",
              tone: "payout",
              body: "Called-up traders pick the Live Funded Account, a Final Payout to Brokerage, or a Final Payout Cash Out.",
            },
            {
              date: "Dec 20, 2026",
              title: "Vest: new Payouts page and Payout Balance",
              tone: "payout",
              body: "Requested profit now lands in a separate Payout Balance. \"Claim\" was renamed Request Payout.",
            },
            {
              date: "Dec 23, 2026",
              title: "Vest: new payout wallets",
              tone: "payout",
              body: "Payout Balance withdrawals on Base and Arbitrum One are sent from new wallets.",
            },
            {
              date: "December 2026",
              title: "FTMO Futures: consistency decides payout timing",
              tone: "rule",
              body: "Sim-Funded payout requests now depend on your best day staying under 40% or 50% of profit since the last payout.",
            },
            {
              date: "December 2026",
              title: "Tradeify: Growth Gauntlet replaces Growth",
              tone: "offer",
              body: "New purchases get the Growth Gauntlet; Growth is no longer sold.",
            },
          ]}
        />
      </Figure>

      <H2>Topstep: Final Payouts and a returned-payout fee</H2>
      <p>
        Moving to a Topstep Live Funded Account has never been automatic: Topstep&apos;s Live team decides when a trader
        is called up. Since December 17, 2026, a trader who is called up chooses one of three paths: the Live Funded
        Account, a Final Payout to Brokerage, or a Final Payout Cash Out.
      </p>
      <Callout title="The catch">
        <p>
          Topstep says all three options close your Express Funded Account immediately, and that choosing either Final
          Payout gives up the move to Live (or to a Pro Account) for that Call Up. The exception is Best Trading
          Combines, which have no path to Live, so those Express Funded Accounts stay open.
        </p>
      </Callout>
      <p>
        Two smaller details are worth knowing. First, Topstep&apos;s payout policy now says that if a payout fails because
        of incorrect bank details, you&apos;ll get an email to fix them, and &ldquo;a $50 bank fee may apply for returned
        Payouts.&rdquo; Check your banking details before you submit. Second, on Live Funded Accounts, Topstep lists the
        profit needed to unlock each 25% Reserve increment on a $25K account as $1,500 ($3,000 on $50K, $6,000 on
        $100K, $9,000 on $150K and $15,000 on $250K).
      </p>

      <H2>FTMO Futures: consistency now gates payouts</H2>
      <p>
        On FTMO&apos;s Futures Sim-Funded accounts, the consistency rule now decides when you can request a payout. Your
        best trading day can&apos;t be more than 40% of your total profit since your last payout on some plans, or 50% on
        others. FTMO says going over the limit is not a rule breach. You just keep trading until your best day drops
        back under the limit, and the count starts again after each payout.
      </p>
      <Figure
        label="FTMO consistency maths"
        caption="FTMO's own example: with a 40% limit and a $2,000 best day, total profit for the payout cycle has to reach at least $5,000 before you can request a payout."
      >
        <ConsistencyDiagram bestDay={2000} limitPct={40} firm="FTMO" />
      </Figure>
      <p>
        For traders who make most of their money on a few big days, this matters more than the profit split. A single
        strong session can push your payout further away, not closer, until smaller days catch up.
      </p>

      <H2>FundedNext Futures: payout limits by method</H2>
      <p>
        FundedNext&apos;s Futures help center sets a $250 minimum for a Performance Reward request, and the most you can
        take in one request depends on the method you choose:
      </p>
      <DataTable
        head={["Method", "Limit per withdrawal (FundedNext help center)"]}
        rows={[
          ["USDT (TRC20, ERC20) or USDC (ERC20)", "Up to $1,999"],
          ["RiseWorks", "No limit"],
          ["Bank transfer", "$1,000 to $50,000"],
          ["Card", "Up to $3,000"],
          ["Transfer to FNmarkets", "No maximum"],
        ]}
      />
      <Callout>
        <p>
          FundedNext also says a processing fee of up to 3.5% applies to all Performance Reward requests, and bank
          transfer isn&apos;t available in some countries. Third-party rule trackers have reported different crypto
          caps this month, so check the help center on the day you request a large payout.
        </p>
      </Callout>

      <H2>Tradeify: the Growth Gauntlet replaces Growth</H2>
      <p>
        Tradeify no longer sells its Growth plan. New purchases get the Growth Gauntlet instead, which Tradeify&apos;s
        help center describes as having payouts every 3 days, a maximum of 5 payouts, a 40% consistency rule, no resets
        and no activation fee. Accounts bought before the change are now called Legacy Growth.
      </p>
      <p>
        The 5-payout limit is the line to read twice. A plan that pays often but stops after five payouts is a
        different deal from one with no payout count limit, especially if you plan to trade the same account for months.
      </p>

      <H2>Vest: payouts now go to a separate balance</H2>
      <p>
        Vest&apos;s December changes were about where your money goes, not whether you qualify. Since December 20,
        profit you request from a Funded Account lands in a new Payout Balance on the Payouts page, kept apart from your
        Trading Balance. From there you can withdraw USDC on Base or Arbitrum One, move it to your Trading Balance, or
        use it to buy an account. On December 23, Vest said Payout Balance withdrawals now come from new wallets. Our{" "}
        <Link href="/blog/vest-payout-rules-plans-and-live-verification">Vest payout rules explainer</Link> covers both
        changes and the new wallet addresses, and you can check real payouts in the <Link href="/payouts">payout feed</Link>.
      </p>

      <H2>Better or worse for traders?</H2>
      <p>
        Not every change is bad news. Here is how we read them, based on what each firm published:
      </p>
      <DataTable
        head={["Change", "Who it helps", "Who it hurts"]}
        rows={[
          ["Topstep Final Payout option", "Traders who would rather cash out than trade Live", "Traders who wanted to keep their Express Funded Account after a Call Up"],
          ["Topstep $50 returned-payout fee", "No one", "Anyone who enters bank details wrong"],
          ["FTMO funded consistency rule", "Steady traders with even daily results", "Traders who rely on one or two big days"],
          ["FundedNext method limits", "Traders who use RiseWorks or bank transfer", "Large payouts sent by crypto or card"],
          ["Tradeify Growth Gauntlet", "Traders who want frequent payouts", "Traders who planned to take more than 5 payouts"],
        ]}
      />

      <InlineCta placement="blog-inline" />

      <H2>What to check before your next payout</H2>
      <ul>
        <li>Which rule version applies to your account: many changes cover only new purchases.</li>
        <li>Whether a consistency rule now decides when you can request, and how it is measured.</li>
        <li>The cap and minimum for the payout method you plan to use, plus any fees.</li>
        <li>Whether a choice (like a Topstep Call Up) closes the account you are trading.</li>
        <li>Your bank or wallet details, before you submit.</li>
      </ul>
      <p>
        For the bigger picture, see <Link href="/blog/prop-firm-payout-fine-print">the payout fine print traders often
        miss</Link> and <Link href="/blog/vest-vs-topstep-vs-apex">Vest vs Topstep vs Apex</Link>.
      </p>

      <Sources
        checked="December 29, 2026"
        items={[
          { label: "Topstep: Live Funded Account Call Up and Call Down Process", href: TOPSTEP_CALLUP },
          { label: "Topstep Payout Policy", href: TOPSTEP_PAYOUT },
          { label: "Topstep: Live Funded Account Parameters", href: TOPSTEP_LFA },
          { label: "FTMO Futures: Trading Objectives and Rules", href: FTMO_RULES },
          { label: "FTMO Futures FAQ: How does your Consistency Rule work?", href: FTMO_CONSISTENCY },
          { label: "FundedNext Futures: Minimum and maximum withdrawal amounts by method", href: FN_LIMITS },
          { label: "Tradeify Help Center: Growth Gauntlet", href: TRADEIFY_GAUNTLET },
          { label: "Vest Exchange Notices", href: NOTICES },
        ]}
      />
    </>
  );
}
