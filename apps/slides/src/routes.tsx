import { listRoutes } from "@tanahiro2010/ssg/list";
import type { Route } from "@tanahiro2010/ssg/routes";
import slidesData from "./data/slides.json";
import site from "../site.config.json";

const items = Object.values(slidesData).flatMap((group) => group.slides);

/**
 * Every route listed here gets its own static HTML file at build time.
 *
 * `/slides/*` は React のルートではない。scripts/build-decks.js が marp / ippon の
 * 出力をそのまま dist/slides/ に置く領域なので、ここに足さないこと。
 */
export const routes: Route[] = listRoutes({
  site,
  heading: "Slides",
  tagline: site.tagline,
  links: [
    { label: "Website", href: "https://tanahiro2010.com" },
    { label: "Blog", href: site.blogUrl },
    { label: "X", href: "https://x.com/tanahiro2010" },
    { label: "GitHub", href: "https://github.com/tanahiro2010/slides" },
    { label: "RSS", href: "/feed.xml" },
  ],
  items,
  emptyText: "まだ公開スライドがありません。",
});
