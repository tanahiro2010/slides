// 公開記事を1本ずつ完結した HTML にして dist/articles/<slug>/index.html へ置く。
//
// スライドのデッキと同じ考え方で、本文は React のツリーに載せない。
// 載せると articles.json の中身がまるごとクライアントのバンドルに入ってしまう。
// 記事は読むだけのページなので、静的 HTML を一覧の隣に並べれば足りる。
//
// vp build が dist/ を空にするので、必ずプリレンダの後に実行すること。

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { renderArticleHtml } from "./article-page.js";

const repoRoot = fileURLToPath(new URL("../../..", import.meta.url));
const distDir = fileURLToPath(new URL("../dist", import.meta.url));
const articlesJson = fileURLToPath(new URL("../src/data/articles.json", import.meta.url));

const { articles } = JSON.parse(fs.readFileSync(articlesJson, "utf8"));

/** 相対パスの画像を、出力先から見たパスに書き換えつつ実体をコピーする。 */
const copyAssets = (srcDir, outDir) => {
  for (const name of ["img", "images", "assets"]) {
    const from = path.join(srcDir, name);
    if (fs.existsSync(from)) fs.cpSync(from, path.join(outDir, name), { recursive: true });
  }
};

/** KaTeX の CSS とフォントを dist/katex/ に複製する。CDN には頼らない。 */
const copyKatex = () => {
  const from = fileURLToPath(new URL("../node_modules/katex/dist", import.meta.url));
  const to = path.join(distDir, "katex");
  fs.mkdirSync(to, { recursive: true });
  fs.copyFileSync(path.join(from, "katex.min.css"), path.join(to, "katex.min.css"));
  fs.cpSync(path.join(from, "fonts"), path.join(to, "fonts"), { recursive: true });
};

const build = () => {
  if (!fs.existsSync(distDir)) {
    throw new Error("dist/ が無い。vp build とプリレンダの後に実行すること");
  }

  for (const article of articles) {
    const srcDir = path.join(repoRoot, article.dir);
    const outDir = path.join(distDir, "articles", article.slug);
    fs.mkdirSync(outDir, { recursive: true });

    fs.writeFileSync(path.join(outDir, "index.html"), renderArticleHtml(article, srcDir));
    copyAssets(srcDir, outDir);
  }

  copyKatex();
  console.log(`built ${articles.length} article(s) -> dist/articles/`);
};

build();
