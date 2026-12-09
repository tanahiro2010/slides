import { listRoutes } from "@tanahiro2010/ssg/list";
import type { Route } from "@tanahiro2010/ssg/routes";
import articlesData from "./data/articles.json";
import site from "../site.config.json";

/**
 * Every route listed here gets its own static HTML file at build time.
 *
 * `/articles/*` は React のルートではない。scripts/build-articles.js が
 * Markdown から起こした HTML をそのまま置く領域なので、ここに足さないこと。
 */
export const routes: Route[] = listRoutes({
  site,
  heading: "Blog",
  tagline: site.tagline,
  links: [
    { label: "Website", href: "https://tanahiro2010.com" },
    { label: "Slides", href: site.slidesUrl },
    { label: "GitHub", href: "https://github.com/tanahiro2010" },
    { label: "RSS", href: "/feed.xml" },
  ],
  items: articlesData.articles,
  emptyText: "まだ公開記事がありません。",
});
