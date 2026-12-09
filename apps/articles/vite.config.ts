import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite-plus";

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));
const articlesJson = fileURLToPath(new URL("./src/data/articles.json", import.meta.url));
const katexDist = fileURLToPath(new URL("./node_modules/katex/dist", import.meta.url));

/**
 * 開発サーバで記事本文を返す。
 *
 * 本番では build-articles.js が dist/ に静的 HTML を書き出すが、dev サーバは
 * dist を見ない。リクエストのたびに article.md を HTML にするので、
 * 記事も article.css も保存してリロードすればそのまま反映される。
 * 記事を新しく足したときだけ、articles.json を作り直すために再起動が要る。
 */
const articlePages = (): Plugin => ({
  name: "article-pages",
  apply: "serve",
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const url = decodeURI((req.url ?? "").split(/[?#]/)[0]);

      // KaTeX の CSS とフォント。本番では dist/katex/ に複製している。
      if (url.startsWith("/katex/")) {
        const file = path.join(
          katexDist,
          url.slice("/katex/".length).replace(/^fonts\//, "fonts/"),
        );
        if (file.startsWith(katexDist) && fs.existsSync(file) && fs.statSync(file).isFile()) {
          res.setHeader(
            "Content-Type",
            url.endsWith(".css") ? "text/css" : "application/octet-stream",
          );
          res.end(fs.readFileSync(file));
          return;
        }
      }

      const match = url.match(/^\/articles\/([^/]+)(?:\/(.*))?$/);
      if (!match || !fs.existsSync(articlesJson)) return next();

      const { articles } = JSON.parse(fs.readFileSync(articlesJson, "utf8"));
      const article = articles.find((a: { slug: string }) => a.slug === match[1]);
      if (!article) return next();

      const srcDir = path.join(repoRoot, article.dir);
      const [, , rest] = match;

      // 記事内の相対パスの画像など。
      if (rest) {
        const file = path.join(srcDir, rest);
        if (
          file.startsWith(srcDir + path.sep) &&
          fs.existsSync(file) &&
          fs.statSync(file).isFile()
        ) {
          res.end(fs.readFileSync(file));
          return;
        }
        return next();
      }

      try {
        // 書き換えた markdown.js / article-page.js も拾えるよう毎回読み込み直す。
        const mod = await server.ssrLoadModule("/scripts/article-page.js");
        const html = await server.transformIndexHtml(url, mod.renderArticleHtml(article, srcDir));
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(html);
      } catch (err) {
        next(err);
      }
    });
  },
});

export default defineConfig({
  plugins: [react(), articlePages()],
});
