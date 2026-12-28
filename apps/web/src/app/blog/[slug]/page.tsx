import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard, CategoryBadge, formatArticleDate } from "@/components/articles/article-card";
import { ArticleCover } from "@/components/articles/graphics";
import { ReferralPanel } from "@/components/referral/referral-cta";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { categoryLabel, getPost, POSTS, relatedPosts } from "@/content/blog";
import { articleLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated,
    keywords: post.keywords,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { Content } = post;
  const related = relatedPosts(post.slug);
  const toc = post.toc ?? [];

  return (
    <>
      <JsonLd
        data={{
          ...articleLd({
            title: post.title,
            description: post.description,
            path: `/blog/${post.slug}`,
            datePublished: post.published,
            dateModified: post.updated,
            type: "Article",
          }),
          articleSection: categoryLabel(post.category),
          keywords: post.keywords.join(", "),
          timeRequired: `PT${post.readingMinutes}M`,
        }}
      />
      <div className="mx-auto max-w-3xl px-6 pt-8 md:px-14">
        <Breadcrumbs
          items={[
            { name: "Articles", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
        />
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href={`/blog?category=${post.category}`}>
            <CategoryBadge category={post.category} />
          </Link>
          <p className="meta">
            <time dateTime={post.published}>{formatArticleDate(post.published)}</time>
            {" · "}
            {post.readingMinutes} min read
            {post.updated !== post.published && (
              <>
                {" · updated "}
                <time dateTime={post.updated}>{formatArticleDate(post.updated)}</time>
              </>
            )}
          </p>
        </div>
        <h1 className="mt-3 max-w-full text-[clamp(1.75rem,8vw,2.25rem)] leading-[0.98] font-medium tracking-[-0.035em] text-ink md:text-[52px]">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-sub">{post.description}</p>
        <ArticleCover kind={post.cover} eyebrow={categoryLabel(post.category)} className="mt-8 border border-line" />
      </div>

      <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        {toc.length > 0 && (
          <nav aria-labelledby="toc-title" className="border border-line">
            <p id="toc-title" className="meta border-b border-line bg-paper px-5 py-2.5 text-ink">
              In this article
            </p>
            <ol className="divide-y divide-line">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="flex min-h-11 items-center gap-3 px-5 py-2 text-[15px] text-ink hover:bg-paper">
                    <span className="font-mono text-[12px] text-signal">{String(i + 1).padStart(2, "0")}</span>
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>

      <article className="prose-tape mx-auto max-w-3xl px-4 pt-2 sm:px-6">
        <Content />
      </article>

      <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
        <ReferralPanel placement="blog" />
      </div>

      <aside className="mx-auto max-w-6xl px-6 pt-14 pb-16 md:px-14 md:pb-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-medium tracking-[-0.02em] text-ink">Related articles</h2>
          <Link href="/blog" className="font-mono text-[12px] tracking-[0.04em] text-signal uppercase hover:underline">
            All articles →
          </Link>
        </div>
        <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <li key={p.slug}>
              <ArticleCard post={p} />
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
