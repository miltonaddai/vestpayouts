import { permanentRedirect } from "next/navigation";

/** /articles is an alias for the articles index at /blog. */
export default function ArticlesAlias() {
  permanentRedirect("/blog");
}
