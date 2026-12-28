import { permanentRedirect } from "next/navigation";

/** /articles/<slug> is an alias for /blog/<slug>. */
export default async function ArticleAlias({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  permanentRedirect(`/blog/${encodeURIComponent(slug)}`);
}
