import Link from "next/link";
import { ArticleCard } from "@/components/articles/article-card";
import { CATEGORIES, type ArticleCategory, type PostMeta } from "@/content/blog/posts";
import { cn } from "@/lib/utils";

export const isCategory = (v: unknown): v is ArticleCategory =>
  typeof v === "string" && CATEGORIES.some((c) => c.id === v);

/** Category tabs as links (?category=...), so filtering works without JavaScript and each view has a URL. */
export function ArticleIndex({ posts, active }: { posts: PostMeta[]; active: ArticleCategory | null }) {
  const shown = active ? posts.filter((p) => p.category === active) : posts;
  const [featured, ...rest] = shown;
  const tabs: { id: ArticleCategory | null; label: string; count: number }[] = [
    { id: null, label: "All", count: posts.length },
    ...CATEGORIES.map((c) => ({ id: c.id, label: c.label, count: posts.filter((p) => p.category === c.id).length })),
  ];
  const activeInfo = CATEGORIES.find((c) => c.id === active);

  return (
    <>
      <nav aria-label="Article categories" className="mt-8 flex flex-wrap gap-px border border-line bg-line">
        {tabs.map((t) => {
          const current = t.id === active;
          return (
            <Link
              key={t.label}
              href={t.id ? `/blog?category=${t.id}` : "/blog"}
              aria-current={current ? "page" : undefined}
              scroll={false}
              className={cn(
                "flex min-h-11 flex-1 items-center justify-center gap-2 px-4 font-mono text-[12px] tracking-[0.04em] whitespace-nowrap uppercase transition-colors",
                current ? "bg-signal-strong text-signal-fg" : "bg-background text-sub hover:bg-paper hover:text-ink",
              )}
            >
              {t.label}
              <span className={cn("text-[11px]", current ? "text-signal-fg/80" : "text-sub")}>{t.count}</span>
            </Link>
          );
        })}
      </nav>
      {activeInfo && <p className="mt-4 text-sub">{activeInfo.description}</p>}

      {featured ? (
        <div className="mt-8">
          <ArticleCard post={featured} featured />
        </div>
      ) : (
        <p className="mt-8 border border-line p-6 text-sub">No articles in this category yet.</p>
      )}
      {rest.length > 0 && (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {rest.map((p) => (
            <li key={p.slug}>
              <ArticleCard post={p} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
