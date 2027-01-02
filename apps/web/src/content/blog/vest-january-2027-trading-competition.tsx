import Link from "next/link";
import { Callout, DataTable, Figure, H2, KeyTakeaways, Sources, StatCards } from "@/components/articles/blocks";
import { BarCompare, Timeline } from "@/components/articles/graphics";
import { InlineCta } from "@/components/content/inline-cta";

const JAN = "https://docs.vestmarkets.com/vest-capital/trading-competition";
const PAST = "https://docs.vestmarkets.com/vest-capital/trading-competition/past-competitions";
const DEC = "https://docs.vestmarkets.com/vest-capital/trading-competition/past-competitions/december-trading-competition";
const NOTICES = "https://docs.vestmarkets.com/platform/exchange-notices";

export default function VestJanuary2027TradingCompetition() {
  return (
    <>
      <p>
        Vest started its January 2027 trading competition on January 1, and the prize pool is again $100,000 in USDC.
        The structure is different from December, though. There are now two leaderboards instead of one, the bonus draws
        are split by account size instead of by account type, and accounts smaller than $10,000 are left out. We read
        Vest&apos;s competition rules on January 2, 2027 and pulled out what matters for traders.
      </p>

      <KeyTakeaways
        items={[
          "The competition runs from Jan 1, 2027 at 12:00 a.m. ET to Jan 29, 2027 at 5:00 p.m. ET. There's no sign-up and no extra fee.",
          "Only accounts bought on or after Jan 1, 2027 are eligible, and only accounts with a starting balance of $10,000 or more take part.",
          "There are two rankings: top dollar PnL and top percent PnL. Each pays $25,000 to the top Instant account and $15,000 to the top Eval account.",
          "Bonus draws pay $5,000 each: two winners among $10K accounts, one among $25K accounts and one among $50K accounts. Accounts of $100K and up aren't in the draws.",
          "Prizes are paid in USDC to a wallet within 30 days of verification, and they don't change your account balance or payouts.",
        ]}
      />

      <StatCards
        stats={[
          { value: "$100,000", label: "Total prizes", note: "$80,000 for top PnL, $20,000 in bonus draws" },
          { value: "Jan 29", label: "Competition ends", note: "5:00 p.m. ET" },
          { value: "$10,000", label: "Smallest eligible account", note: "Smaller accounts aren't part of it" },
        ]}
      />

      <H2>How the January competition works</H2>
      <p>
        Entry is automatic. Every Vest Capital account with a starting balance of $10,000 or more that trades during the
        competition period is entered, as long as it was bought on or after January 1. Instant accounts go into the
        Instant category. Evaluation accounts of any type, including custom builds, go into the Eval category once they
        pass. Vest is clear that &ldquo;Eval&rdquo; means accounts bought as an evaluation that have passed, not accounts
        still in the Evaluation Phase.
      </p>
      <p>
        Only Funded Account trading counts. Profit made while an account is still in its evaluation doesn&apos;t count
        toward the rankings, and it doesn&apos;t carry over when the account passes. You can enter as many accounts as you
        like, but each account is ranked on its own and results are never combined. One person can win more than one
        prize with different accounts.
      </p>
      <Figure label="January 2027 competition timeline" caption="Dates and times from Vest's January 2027 Trading Competition rules, checked January 2, 2027.">
        <Timeline
          items={[
            {
              date: "Jan 1, 2027, 12:00 a.m. ET",
              title: "Competition starts",
              tone: "offer",
              body: "Only accounts bought from this moment are eligible. Accounts bought earlier, including December competition accounts, are not.",
            },
            {
              date: "Jan 1 to Jan 29",
              title: "Trading window",
              tone: "rule",
              body: "Only trades closed inside this window count. Market hours and holiday closures follow Vest's Exchange Notices.",
            },
            {
              date: "Jan 29, 2027, 5:00 p.m. ET",
              title: "Competition ends",
              tone: "rule",
              body: "Open positions at the end time don't count. Eval accounts must have passed by now to be in a bonus draw.",
            },
            {
              date: "After the end",
              title: "Checks, draws and prizes",
              tone: "payout",
              body: "Vest checks identity and eligibility, runs the bonus draws and announces winners on @Vest. Prizes are paid in USDC within 30 days of verification.",
            },
          ]}
        />
      </Figure>

      <H2>What changed from December</H2>
      <p>
        December&apos;s competition also had $100,000 in prizes, but it was split differently: $60,000 for the top PnL
        accounts and $40,000 in bonus draws. January moves more of the pool to the leaderboards and adds a second way to
        win them.
      </p>
      <DataTable
        head={["", "December 2026", "January 2027"]}
        rows={[
          ["Rankings", "Top dollar PnL only", "Top dollar PnL and top percent PnL"],
          ["Top PnL prizes", "$40,000 Instant, $20,000 Eval", "$25,000 Instant and $15,000 Eval on each ranking"],
          ["Share for top PnL", "$60,000", "$80,000"],
          ["Bonus draws", "By account type: four Instant and four Eval winners, $5,000 each", "By account size: two $10K, one $25K and one $50K winner, $5,000 each"],
          ["Share for bonus draws", "$40,000", "$20,000"],
          ["Smallest accounts", "Smaller accounts were in the bonus draws", "Accounts under $10,000 aren't part of the competition"],
        ]}
      />
      <p>
        December&apos;s top PnL winners finished with +$115,635 net realized PnL on the Instant side and +$119,272 on the
        Eval side, according to Vest&apos;s Past Competitions page. Those are big numbers, which is part of why the new
        percent ranking matters: it gives smaller accounts a separate way to compete.
      </p>

      <H2>The two leaderboards: dollar PnL and percent PnL</H2>
      <p>
        Both rankings use net realized PnL in US dollars, after trading fees and funding, from trades closed during the
        competition period. The dollar ranking orders accounts by that amount. The percent ranking divides it by the
        account&apos;s starting balance. Vest&apos;s example: $5,000 in net realized PnL on a $25,000 account is 20%.
      </p>
      <Figure label="January top PnL prizes" caption="Prize for the single top account in each ranking and category, from Vest's January 2027 rules.">
        <BarCompare
          rows={[
            { label: "Top $ PnL, Instant", value: 25000, display: "$25,000", highlight: true },
            { label: "Top % PnL, Instant", value: 25000, display: "$25,000", highlight: true },
            { label: "Top $ PnL, Eval", value: 15000, display: "$15,000" },
            { label: "Top % PnL, Eval", value: 15000, display: "$15,000" },
          ]}
        />
      </Figure>
      <p>
        Accounts with a starting balance of $25,000, $50,000, or $100,000 and up are in both rankings, and all of these
        sizes, including $500,000 accounts, are ranked together in their category. The same account can win both the top
        dollar prize and the top percent prize. Ties split the prize equally between the tied accounts.
      </p>
      <Callout tone="info" title="Why percent helps smaller accounts">
        <p>
          On the dollar leaderboard, a $100,000 account has more room to build a large PnL than a $25,000 account. On the
          percent leaderboard, a $25,000 account that makes $5,000 (20%) ranks above a $100,000 account that makes
          $15,000 (15%). That&apos;s our illustration of Vest&apos;s formula, not a Vest example.
        </p>
      </Callout>

      <H2>Bonus draws by account size</H2>
      <p>
        Instant and Evaluation accounts share the same draws this month. Each account bought is one entry in the draw for
        its size.
      </p>
      <DataTable
        head={["Draw", "Who's in it", "Prize"]}
        rows={[
          ["$10K", "Accounts with a $10,000 starting balance", "$5,000 each to two accounts drawn at random"],
          ["$25K", "Accounts with a $25,000 starting balance", "$5,000 to one account drawn at random"],
          ["$50K", "Accounts with a $50,000 starting balance", "$5,000 to one account drawn at random"],
        ]}
      />
      <p>
        To be in a draw, an account has to be bought between the start and end of the competition and not have breached.
        Evaluation accounts also have to pass by the end of the competition period. An account that breaches its drawdown
        or daily loss limit loses its entry, and refunded or charged back accounts are removed. An account can win a
        bonus draw and a top PnL prize.
      </p>

      <H2>Fine print traders might miss</H2>
      <ul>
        <li>
          <strong>Old accounts don&apos;t count.</strong> Only accounts bought on or after January 1, 2027 are eligible.
          A December account you&apos;re still trading isn&apos;t entered.
        </li>
        <li>
          <strong>Accounts under $10,000 are out.</strong> Vest says accounts with a starting balance under $10,000 are
          not part of this competition, so they can&apos;t win a draw either.
        </li>
        <li>
          <strong>$10K accounts are draws only.</strong> They can win a bonus draw but not a top PnL prize.
        </li>
        <li>
          <strong>$100K and larger accounts get no draw.</strong> They compete on the two leaderboards only.
        </li>
        <li>
          <strong>A breach ends draw chances, not leaderboard chances.</strong> A breached account stays on the
          leaderboard and stays eligible for the top PnL prizes, ranked on its PnL up to the breach. Refunded, charged
          back or suspended accounts can&apos;t win.
        </li>
        <li>
          <strong>Open trades at the end don&apos;t count.</strong> Only trades closed during the competition period are
          included.
        </li>
        <li>
          <strong>Self-matching is not allowed.</strong> Vest can remove or disqualify accounts for breaking its rules,
          and its decisions on rankings and eligibility are final.
        </li>
      </ul>

      <Callout>
        <p>
          The $10,000 minimum matters if you were thinking about one of Vest&apos;s smaller sizes. Check the starting
          balance of the account you buy, not just its price, before you count on being entered.
        </p>
      </Callout>

      <InlineCta placement="blog-inline" />

      <H2>How prizes are paid</H2>
      <p>
        Vest says prizes are promotional awards paid from its own corporate funds. They aren&apos;t a profit split,
        aren&apos;t Program compensation, and don&apos;t change any account&apos;s balance or payouts. Winners are paid in
        USDC to a wallet within 30 days of verification, are responsible for any taxes, and can&apos;t transfer their
        prize. Your normal payouts from a funded account still follow Vest&apos;s payout rules, which we explain in{" "}
        <Link href="/blog/vest-payout-rules-plans-and-live-verification">Vest payout rules, plans and live verification</Link>.
        You can check real payouts in the <Link href="/payouts">payout feed</Link>.
      </p>
      <p>
        For the wider picture of recent rule changes across prop firms, see{" "}
        <Link href="/blog/december-2026-prop-firm-payout-rule-changes">December 2026 prop firm payout rule changes</Link>.
      </p>

      <Sources
        checked="January 2, 2027"
        items={[
          { label: "Vest: January 2027 Trading Competition rules", href: JAN },
          { label: "Vest: Past Competitions (December and November 2026 results)", href: PAST },
          { label: "Vest: December Trading Competition rules", href: DEC },
          { label: "Vest Exchange Notices", href: NOTICES },
        ]}
      />
    </>
  );
}
