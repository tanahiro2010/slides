// 記事 1 本ぶんの HTML を作る。本番ビルド（build-articles.js）と
// 開発サーバ（vite.config.ts のミドルウェア）で同じものを使う。

import * as fs from "node:fs";
import { fileURLToPath } from "node:url";
import { blogPostingSchema, breadcrumbSchema, renderHead } from "@tanahiro2010/ssg/head";
import { createMarkdown, esc } from "./markdown.js";

const articleCssFile = fileURLToPath(new URL("../styles/article.css", import.meta.url));

const site = JSON.parse(
  fs.readFileSync(fileURLToPath(new URL("../site.config.json", import.meta.url)), "utf8"),
);

/**
 * 下まで読んだ人が戻れるようにする。
 * 本文が長いので、スクロールしたら右下に「上へ」を出す。
 */
const TOP_BUTTON = `<button type="button" id="to-top" aria-label="ページ上部へ戻る" hidden>&uarr;</button>
<script>
(() => {
  const btn = document.getElementById("to-top");
  const onScroll = () => { btn.hidden = window.scrollY < 600; };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  btn.addEventListener("click", () => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
})();
</script>`;

const KATEX_LINK = '<link rel="stylesheet" href="/katex/katex.min.css">';

const MERMAID_SCRIPT = `<script type="module">
import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";
mermaid.initialize({
  startOnLoad: true,
  theme: matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "neutral",
});
</script>`;

const page = (article, articleCss, body, { hasMermaid, hasMath }) => `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
${renderHead({
  site,
  title: `${article.title} | ${site.title}`,
  description: article.description,
  pathname: article.path,
  type: "article",
  image: article.image,
  publishedAt: article.date,
  modifiedAt: article.updated,
  jsonLd: [
    blogPostingSchema(site, article),
    breadcrumbSchema(site, [
      { name: "Blog", path: "/" },
      { name: article.title, path: article.path },
    ]),
  ],
})}
<style>${articleCss}</style>
${hasMath ? KATEX_LINK : ""}
${hasMermaid ? MERMAID_SCRIPT : ""}
</head>
<body>
<main>
<nav class="article-top">
<a href="/">&larr; 記事一覧</a>
${article.slideUrl ? `<a href="${esc(article.slideUrl)}">スライド版</a>` : ""}
</nav>
<article>
<header class="article-header">
<h1>${esc(article.title)}</h1>
<p class="meta"><time datetime="${esc(article.date)}">${esc(article.date)}</time></p>
</header>
<div class="prose">
${body}
</div>
</article>
<nav class="article-nav">
<a href="/">&larr; 記事一覧</a>
${article.slideUrl ? `<a href="${esc(article.slideUrl)}">スライド版を見る &rarr;</a>` : ""}
</nav>
<footer>© tanahiro2010</footer>
</main>
${TOP_BUTTON}
</body>
</html>
`;

const md = await createMarkdown();

/**
 * article.md を読んで、完結した HTML 1 枚にする。
 * CSS は呼ぶたびに読み直す。開発中に直した色がすぐ見えるように。
 */
export const renderArticleHtml = (article, srcDir) => {
  const source = fs.readFileSync(`${srcDir}/article.md`, "utf8");
  const markdown = source
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "")
    // 先頭の `# 見出し` はページ上部に別途出すので本文からは落とす。
    .replace(/^\s*#\s+.+$/m, "");
  const env = {};
  const body = md.render(markdown, env);
  const articleCss = fs.readFileSync(articleCssFile, "utf8");
  return page(article, articleCss, body, { hasMermaid: env.hasMermaid, hasMath: env.hasMath });
};
