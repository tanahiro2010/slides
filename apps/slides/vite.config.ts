import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite-plus";

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));
const slidesJson = fileURLToPath(new URL("./src/data/slides.json", import.meta.url));
const themeAssets = path.join(repoRoot, ".marp/assets");

/** 中身を見に行かないフォルダ。build-decks.js と同じ。 */
const SKIP_DIRS = new Set(["node_modules", ".git", "sandbox", "codelab"]);

type Slide = { slug: string; dir: string; renderer: string };

const isFile = (file: string) => fs.existsSync(file) && fs.statSync(file).isFile();

/** デッキフォルダの中からファイル名で探す。`outputs/x.png` のような参照ずれ対策。 */
const findByBasename = (dir: string, name: string): string | undefined => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      const found = findByBasename(file, name);
      if (found) return found;
    } else if (entry.name === name) {
      return file;
    }
  }
};

/**
 * 開発サーバでスライド本体を返す。
 *
 * 本番では build-decks.js が dist/ に静的 HTML を書き出すが、dev サーバは
 * dist を見ない。リクエストのたびに slide.md を marp / ippon で HTML にするので、
 * 保存してリロードすればそのまま反映される（marp は毎回プロセスを起こすので 1 秒ほどかかる）。
 * デッキを新しく足したときだけ、slides.json を作り直すために再起動が要る。
 */
const slidePages = (): Plugin => ({
  name: "slide-pages",
  apply: "serve",
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const url = decodeURI((req.url ?? "").split(/[?#]/)[0]);

      // Marp テーマが `../../assets/...` で参照する資産。本番では dist/assets/ に複製している。
      if (url.startsWith("/assets/")) {
        const file = path.join(themeAssets, url.slice("/assets/".length));
        if (file.startsWith(themeAssets + path.sep) && isFile(file)) {
          res.end(fs.readFileSync(file));
          return;
        }
        return next();
      }

      const match = url.match(/^\/slides\/([^/]+)(?:\/(.*))?$/);
      if (!match || !fs.existsSync(slidesJson)) return next();

      const groups: Record<string, { slides: Slide[] }> = JSON.parse(
        fs.readFileSync(slidesJson, "utf8"),
      );
      const slide = Object.values(groups)
        .flatMap((group) => group.slides)
        .find((s) => s.slug === match[1]);
      if (!slide) return next();

      const srcDir = path.join(repoRoot, slide.dir);
      const [, , rest] = match;

      // デッキの画像など。参照どおりの場所に無ければファイル名で探す。
      if (rest) {
        const direct = path.join(srcDir, rest);
        const file =
          direct.startsWith(srcDir + path.sep) && isFile(direct)
            ? direct
            : findByBasename(srcDir, path.basename(rest));
        if (file) {
          res.end(fs.readFileSync(file));
          return;
        }
        return next();
      }

      try {
        const mod = await server.ssrLoadModule("/scripts/deck-page.js");
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(mod.renderDeckHtml(slide, srcDir));
      } catch (err) {
        next(err);
      }
    });
  },
});

export default defineConfig({
  plugins: [react(), slidePages()],
});
