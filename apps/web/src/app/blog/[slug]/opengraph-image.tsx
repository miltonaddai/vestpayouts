import { categoryLabel, getPostMeta } from "@/content/blog/posts";
import { OG_SIZE, ogCard } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "VestPayouts article";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostMeta(slug);
  return ogCard({
    eyebrow: post ? categoryLabel(post.category) : "Article",
    title: post?.title ?? "VestPayouts article",
    footer: "Vest payouts, explained",
  });
}
