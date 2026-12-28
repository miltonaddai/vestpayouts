import { ArticleIndex, isCategory } from "@/components/articles/article-index";
import { ReferralPanel } from "@/components/referral/referral-cta";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { POST_META } from "@/content/blog/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Articles — Vest Updates, Prop Firm Comparisons and Policy Alerts",
  description:
    "VestPayouts articles: Vest updates and plan changes, Vest vs other prop firms on rules and payouts, policy fine print traders might miss, and step-by-step payout guides.",
  path: "/blog",
  keywords: ["Vest articles", "Vest updates", "prop firm comparison", "prop firm payout rules", "Vest guide"],
});

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  const active = isCategory(category) ? category : null;
  return (
    <div className="mx-auto max-w-6xl px-6 pt-8 pb-16 md:px-14 md:pb-24">
      <Breadcrumbs items={[{ name: "Articles", path: "/blog" }]} />
      <p className="meta mt-6">§ Articles</p>
      <h1 className="mt-3 max-w-full text-[clamp(1.75rem,8vw,2.25rem)] leading-[0.96] font-medium tracking-[-0.035em] text-ink md:text-[56px]">
        Articles
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-sub">
        Vest updates, comparisons with other prop firms, and the policy fine print traders might miss. Rules and prices
        are checked against each firm&apos;s own pages and dated in every article.
      </p>
      <ArticleIndex posts={POST_META} active={active} />
      <ReferralPanel placement="blog" className="mt-14" />
    </div>
  );
}
