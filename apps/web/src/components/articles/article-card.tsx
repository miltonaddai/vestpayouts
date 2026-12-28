import Link from "next/link";
import { ArticleCover } from "@/components/articles/graphics";
import { categoryLabel, type PostMeta } from "@/content/blog/posts";
import { cn } from "@/lib/utils";

export function formatArticleDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

const BADGE: Record<PostMeta["category"], string> = {
  updates: "border-green text-green",
  comparisons: "border-signal text-signal",
  policy: "border-orange text-orange",
  guides: "border-line text-sub",
};

export function CategoryBadge({ category, className }: { category: PostMeta["category"]; className?: string }) {
  return (
    <span className={cn("inline-flex border px-2 py-0.5 font-mono text-[11px] tracking-[0.06em] uppercase", BADGE[category], className)}>
      {categoryLabel(category)}
    </span>
  );
}

export function ArticleCard({ post, featured = false }: { post: PostMeta; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group flex h-full flex-col border border-line bg-background transition-colors hover:bg-paper",
        featured && "md:grid md:grid-cols-[1.1fr_1fr]",
      )}
    >
      <ArticleCover kind={post.cover} eyebrow={categoryLabel(post.category)} compact={!featured} className={cn("border-b border-line", featured && "md:border-r md:border-b-0")} />
      <div className={cn("flex flex-1 flex-col p-5", featured && "md:justify-center md:p-8")}>
        <div className="flex flex-wrap items-center gap-3">
          <CategoryBadge category={post.category} />
          <span className="meta">
            <time dateTime={post.published}>{formatArticleDate(post.published)}</time> · {post.readingMinutes} min read
          </span>
        </div>
        <h2 className={cn("mt-3 font-medium tracking-[-0.02em] text-ink group-hover:underline group-hover:underline-offset-4", featured ? "text-2xl md:text-[32px] md:leading-[1.1]" : "text-xl")}>
          {post.title}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-sub">{post.description}</p>
        <span className="mt-4 font-mono text-[12px] tracking-[0.04em] text-signal uppercase">Read article →</span>
      </div>
    </Link>
  );
}
