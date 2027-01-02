import type { ComponentType } from "react";
import HowToGetPaid from "./how-to-get-paid-on-vest";
import InstantVsEvaluation from "./vest-instant-vs-evaluation";
import PayoutProof from "./vest-payout-proof";
import VsCompetitors from "./vest-vs-competitors";
import RulesPlansVerification from "./vest-payout-rules-plans-and-live-verification";
import VsTopstepApex from "./vest-vs-topstep-vs-apex";
import FinePrint from "./prop-firm-payout-fine-print";
import December2026PayoutChanges from "./december-2026-prop-firm-payout-rule-changes";
import January2027Competition from "./vest-january-2027-trading-competition";
import { getPostMeta, POST_META, type PostMeta } from "./posts";

export type { PostMeta, ArticleCategory, TocItem } from "./posts";
export { POST_META as BLOG_POSTS, getPostMeta, CATEGORIES, categoryLabel } from "./posts";

/*
 * Adding an article:
 *  1. Create ./<slug>.tsx exporting a default component (use the blocks in @/components/articles/blocks
 *     and the graphics in @/components/articles/graphics).
 *  2. Add its metadata to POST_META in ./posts.ts (category, cover, toc).
 *  3. Register the component here under the same slug.
 * The index, article page, OG image and sitemap pick it up automatically.
 */
const CONTENT: Record<string, ComponentType> = {
  "vest-january-2027-trading-competition": January2027Competition,
  "december-2026-prop-firm-payout-rule-changes": December2026PayoutChanges,
  "vest-payout-rules-plans-and-live-verification": RulesPlansVerification,
  "vest-vs-topstep-vs-apex": VsTopstepApex,
  "prop-firm-payout-fine-print": FinePrint,
  "how-to-get-paid-on-vest": HowToGetPaid,
  "vest-payout-proof": PayoutProof,
  "vest-vs-competitors": VsCompetitors,
  "vest-instant-vs-evaluation": InstantVsEvaluation,
};

export interface Post extends PostMeta {
  Content: ComponentType;
}

export const POSTS: Post[] = POST_META.map((meta) => ({ ...meta, Content: CONTENT[meta.slug] }));

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug) ?? null;

/** Related articles: same category first, then the newest others. */
export function relatedPosts(slug: string, limit = 3): PostMeta[] {
  const current = getPostMeta(slug);
  const others = POST_META.filter((p) => p.slug !== slug);
  const same = others.filter((p) => current && p.category === current.category);
  const rest = others.filter((p) => !current || p.category !== current.category);
  return [...same, ...rest].slice(0, limit);
}
