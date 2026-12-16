// デッキ 1 本ぶんの HTML を作る。本番ビルド（build-decks.js）と
// 開発サーバ（vite.config.ts のミドルウェア）で同じものを使う。

import { execFileSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import {
  breadcrumbSchema,
  injectHead,
  presentationSchema,
  renderHead,
} from "@tanahiro2010/ssg/head";
import { render } from "ippon-slides";

const repoRoot = fileURLToPath(new URL("../../..", import.meta.url));
const marpBin = fileURLToPath(new URL("../node_modules/.bin/marp", import.meta.url));
const gdgTheme = path.join(repoRoot, ".marp/gdg.css");

const site = JSON.parse(
  fs.readFileSync(fileURLToPath(new URL("../site.config.json", import.meta.url)), "utf8"),
);

/**
 * デッキの HTML に meta / OGP / 構造化データを足す。
 *
 * marp も ippon も <title> しか出さないので、このままだと
 * サイトの大半のページが検索結果で説明文を持てない。
 */
/**
 * 記事版への導線。デッキ本体はスライドショーなので本文に差し込めない。
 * 右上に小さく固定表示し、全画面表示中は消す（操作の邪魔になるため）。
 */
export const articleBadge = (slide) =>
  slide.articleUrl
    ? `<style>
#to-article{position:fixed;top:12px;right:12px;z-index:9999;padding:6px 12px;
border:1px solid rgba(128,128,128,.4);border-radius:999px;background:rgba(255,255,255,.92);
color:#111;font:500 13px/1 system-ui,sans-serif;text-decoration:none;backdrop-filter:blur(4px)}
#to-article:hover{border-color:#0645ad;color:#0645ad}
:fullscreen #to-article,body:fullscreen #to-article{display:none}
@media print{#to-article{display:none}}</style>
<a id="to-article" href="${slide.articleUrl}">記事版を読む &rarr;</a>`
    : "";

export const addSeo = (html, slide) =>
  injectHead(
    html,
    renderHead({
      site,
      title: `${slide.title} | ${site.title}`,
      description: slide.description,
      pathname: slide.path,
      type: "article",
      image: slide.image,
      publishedAt: slide.date,
      modifiedAt: slide.updated,
      jsonLd: [
        presentationSchema(site, slide),
        breadcrumbSchema(site, [
          { name: "Slides", path: "/" },
          { name: slide.title, path: slide.path },
        ]),
      ],
    }),
  );

/** Marp。テーマ gdg はリポジトリの .marp/gdg.css から読み込む。 */
const buildMarp = (srcDir) => {
  // marp-cli は出力をファイルにしか書けないので、一時フォルダ経由で受け取る。
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "marp-"));
  const outFile = path.join(tmpDir, "index.html");
  try {
    execFileSync(
      marpBin,
      [
        "--allow-local-files",
        "--theme-set",
        gdgTheme,
        "--html",
        path.join(srcDir, "slide.md"),
        "-o",
        outFile,
      ],
      { stdio: ["ignore", "ignore", "pipe"] },
    );
    return fs.readFileSync(outFile, "utf8");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
};

/**
 * ippon-slides。
 *
 * outDir には出力先ではなく srcDir を渡す。render は画像を
 * `relative(outDir, 実ファイル)` に書き換えるので、本物の出力先を渡すと
 * `../../../../slides/speakerdeck/.../img/x.png` という dist の外を指すパスになり、
 * ローカルのファイルとして開く分には繋がってもサイトからは必ず死ぬ。
 * srcDir 基準なら `img/x.png` のまま残り、copyImages が隣に置いた img/ と一致する。
 */
const buildIppon = (srcDir) => {
  const md = fs.readFileSync(path.join(srcDir, "slide.md"), "utf8");
  return render(md, { baseDir: srcDir, outDir: srcDir }).html;
};

/** デッキの本体ファイル。html は手書きの slide.html をそのまま使う。 */
export const sourceFileOf = (slide) => (slide.renderer === "html" ? "slide.html" : "slide.md");

const RENDERERS = {
  marp: buildMarp,
  ippon: buildIppon,
  html: (srcDir) => fs.readFileSync(path.join(srcDir, "slide.html"), "utf8"),
};

/** レンダラが吐いた HTML に、SEO 用の meta と記事版へのバッジを足して返す。 */
export const renderDeckHtml = (slide, srcDir) => {
  const html = RENDERERS[slide.renderer](srcDir);
  const badge = articleBadge(slide);
  const seo = addSeo(html, slide);
  return badge ? seo.replace(/<\/body>/i, `${badge}\n</body>`) : seo;
};
