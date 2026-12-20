# references — そろそろDupinを使おう。

| | |
| --- | --- |
| 調査日 | 2026-12-20 |
| 対象 | Dupin（dupinapp/dupin、nightly） |
| 用途 | slide.md / article.md |

## 確認した主張

| # | 主張 | 判定 | 根拠 |
| --- | --- | --- | --- |
| 1 | Rustを中心に開発されているオープンソースのmacOS向けランチャー | ✅ 確認 | GitHub リポジトリ / languages API |
| 2 | GPL-3.0-or-later | ✅ 確認 | `LICENSE` / README |
| 3 | アプリ検索のキー入力から結果表示まで p95 3ms未満、CIで継続計測 | ✅ 確認（公式の記載） | README / dupin.app / `latency.yml` / `ci.yml` |
| 4 | Extension は TypeScript で書ける | ✅ 確認 | `docs/features/extensions.md` / `docs/architecture.md` |
| 5 | Extension は付与された権限のもとでサンドボックス化される | ✅ 確認 | `docs/architecture.md` / `docs/extension-capabilities.md` / `docs/features/extension-permissions.md` |
| 6 | `brew install --cask dupinapp/tap/dupin@nightly` | ✅ 確認 | README / homebrew-tap の `Casks/dupin@nightly.rb` |
| 7 | `nix profile install github:dupinapp/dupin` | ✅ 確認 | README / `flake.nix` |
| 8 | デフォルトの呼び出しキーは ⌘Space、Spotlight との競合を解消する必要がある | ✅ 確認 | `docs/features/hotkeys.md` / `docs/faq.md` |
| 9 | 執筆者がメンテナーの一人 | ✅ 確認 | `dupinapp` org のメンバー（public members に `tanahiro2010`）/ contributors 2 番目（22 commits） |
| 10 | ランチャーは「デスクトップへの入口」という設計思想 | ✅ 確認 | `docs/philosophy.md` |
| 11 | Nightly 版のみ（最初のリリース前） | ✅ 確認 | GitHub Releases / dupin.app |
| 12 | v0.1.0 リリースに向けて準備中 | ⚠️ 内部情報 | メンテナー本人からの共有（2026-12-20）。公開ソースには無いので「準備しているところ」とだけ書く |
| 13 | ファイル名検索・ファイル内容検索ができる | ✅ 確認 | `docs/features/files.md` / `docs/features/folder-browsing.md` |

---

## 1. Rustを中心に開発されているmacOS向けランチャー

**判定: 確認。**

- [dupinapp/dupin](https://github.com/dupinapp/dupin) — README
  > **The doorway to your Mac: type a keyword, reach anything.**
- `gh api repos/dupinapp/dupin/languages` — 2026-12-20 時点

  | 言語 | バイト数 |
  | --- | ---: |
  | Rust | 5,315,725 |
  | Nushell | 417,235 |
  | TypeScript | 451,980 |
  | Nix | 62,316 |
  | Svelte | 86,882 |
  | Swift | 8,540 |

  → Rust が全体の約 8 割で「中心」はそのまま成り立つ。TS は拡張機能 SDK と examples 側。
- [dupin.app](https://dupin.app/) — 「Written in Rust」「No web view, no Electron」
- `docs/architecture.md` — 検索・ランキングは UI フレームワークや OS API から独立、という構成

### 記事に使える切り口

- リポジトリ作成は 2026-11-21。まだ 1 か月のプロジェクト
- `docs/architecture.md` がかなり詳細。設計の考え方を拾うならここ

---

## 2. ライセンスは GPL-3.0-or-later

**判定: 確認。**

- `LICENSE`
  > Except where a file or accompanying notice states otherwise, Dupin is licensed under the GNU General Public License v3.0 or later (GPL-3.0-or-later).
- `CONTRIBUTING.md` — 最初の PR をマージする前に CLA への署名が必要
  > Before your first pull request can be merged, sign the Contributor License Agreement once by commenting on the pull request
  - CLA は GPL 以外の条件でも提供できるようにするため。著作権はコントリビューターに残る

### 記事に使える切り口

- 「Pull Request を出せる」は正しいが、**マージには CLA 署名が要る**。記事では触れてもいい

---

## 3. 検索性能 p95 3ms未満・CIで計測

**判定: 確認（公式の記載）。自分で計測はしていない。**

- README
  > **Fast.** The panel is already drawn when you press the hotkey, and app search shows its results under 3 ms after each keystroke (p95, measured in CI on every change to the app).
- [dupin.app](https://dupin.app/)
  > Under 3 ms from a keystroke to the frame that shows its results, at the 95th percentile, measured in CI on every change. The panel is drawn before you press the hotkey.
- `.github/workflows/latency.yml` — `blacksmith-12vcpu-macos-26` で `latency-build` → `latency-measure` → main と比較してレポート。`latency-parity` で拡張機能もネイティブと同等以上に縛る
- `.github/workflows/ci.yml` — `latency` ジョブが `./.github/workflows/latency.yml` を呼ぶ。`push` / `pull_request` の両方で起動
- `docs/architecture.md` — パネルは隠れている間に事前描画され、ホットキーは表示するだけ

### 記事に使える切り口

- 「Rust だから速い」ではなく「**計測して維持している**」という切り口は README の文言と合っている
- 3ms は「アプリ検索」の数字。全機能が 3ms とは書いていない

---

## 4. Extension は TypeScript で開発できる

**判定: 確認。**

- `docs/features/extensions.md`
  > An extension is a JavaScript or TypeScript package that answers one keyword: type the keyword and Space, then a query, and Dupin shows the rows the extension returns.
- `docs/architecture.md` — TypeScript は oxc パーサーで型を落とし、QuickJS-ng でコンパイルして実行。ビルドや型チェックは実行時にはせず、`dupin ext new / build / dev / test` の側で行う
- 拡張機能は Git からインストールする（`dupin ext install`）

### 記事に使える切り口

- 「TypeScript で書ける」は正しい。ただし実行時に走るのは型を落とした JS（QuickJS-ng）
- 記事の「Extension」の説明はこの docs の言い回しに合わせると正確

---

## 5. Extension のサンドボックスと権限

**判定: 確認。**

- `docs/architecture.md`
  > The extension host, Dupin's executable started with `--extension-host`, confines itself with the macOS sandbox before touching guest code.
  > it then runs each query in a fresh runtime with separate heap, stack, deadline and promise-job limits.
  > `dupin-broker` holds the extension authority model, with declared capabilities, per-revision grants and revocable permits
- `docs/extension-capabilities.md`
  > An extension has no access to host services by default. It declares the services it wants under `capabilities` in the `dupin` key of its `package.json`, and you allow each scope in the panel or in Settings → Extensions.
  - capability の例: `http` / `files` / `exec` / `storage` / `clipboard` / `calendar` / `windows` など
- `docs/features/extension-permissions.md` — 許可・拒否の UI とキー

### 記事に使える切り口

- 「付与された権限のもとでサンドボックス化」は docs の記述そのまま
- プロセスはパッケージごとに分かれ、コンパイル用と常駐用がある（`architecture.md`）

---

## 6. インストール方法

**判定: 確認。**

- README
  ```sh
  brew install --cask dupinapp/tap/dupin@nightly
  nix profile install github:dupinapp/dupin
  ```
- `dupinapp/homebrew-tap` の `Casks/dupin@nightly.rb` を確認
- リポジトリに `flake.nix` を確認
- 動作要件: Apple silicon、macOS 14 以上（`docs/faq.md` / dupin.app）

### 記事に使える切り口

- 記事のコマンドは README と一致。追加するなら「Apple silicon / macOS 14 以上」の要件

---

## 7. ホットキーと Spotlight

**判定: 確認。**

- `docs/features/hotkeys.md`
  > macOS delivers a shortcut to only one app, so free the hotkey elsewhere first; ⌘Space belongs to Spotlight by default.
- `docs/faq.md`
  > macOS delivers a keyboard shortcut to only one app at a time, so Spotlight's shortcut (or another launcher's) must be disabled or reassigned first.
- デフォルトのホットキーは `cmd+space`（`docs/features/hotkeys.md` の Configuration 例）
- dupin.app の Download 付近にも「Free ⌘Space from Spotlight first」

### 記事に使える切り口

- 記事の「デフォルトの呼び出しキーを利用する場合は〜競合を解消」は正確

---

## 8. 設計思想（ランチャーは入口）

**判定: 確認。**

- `docs/philosophy.md`
  > **A launcher should be the doorway to your desktop, not a replacement for it.**
  > **A doorway, not a replacement.** The launcher gets you to your desktop; the desktop is where the work happens.
  > **The panel is transient.** It appears, you act, and it vanishes.
  > **Same keys everywhere.**
  > **Extensions agents can write.** Anything outside a launcher's job belongs in an extension that you or an agent can write, not in the core.
- 影響元として LaunchBar / Quicksilver / Alfred / Spotlight / Raycast、unite.vim / denite.nvim / ddu.vim を挙げている

### 記事に使える切り口

- 記事の「ランチャーであることを忘れていない」「入口」の節は philosophy.md の文言と対応させられる

---

## 計測（自分で取った一次ソース）

### リポジトリの規模（2026-12-20）

```sh
gh api repos/dupinapp/dupin --jq '{created:.created_at,pushed:.pushed_at,stars:.stargazers_count,forks:.forks_count,open_issues:.open_issues_count}'
gh api repos/dupinapp/dupin/contributors --jq '.[:15][] | "\(.login) \(.contributions)"'
gh api repos/dupinapp/dupin/languages
gh api "repos/dupinapp/dupin/releases?per_page=10" --jq '.[] | "\(.published_at[:10]) \(.tag_name) prerelease=\(.prerelease)"'
```

- 作成: 2026-11-21 / 最終 push: 2026-12-20
- Star 52 / Fork 9 / open issues 37 / watchers 2
- contributors: ryoppippi 496, tanahiro2010 22, yasunogithub 4, vaporwavie 1, conao3 1, ubugeeei 1
- Releases: `nightly`（prerelease）のみ

### 環境

- 計測日 2026-12-20
- 取得方法: `gh api` / `curl` による GitHub・公式サイトの読み取り（アプリ本体の起動はしていない）

---

## 9. 執筆者がメンテナーの一人

**判定: 確認。**

```sh
gh api orgs/dupinapp/members --jq '.[].login'
gh api orgs/dupinapp/public_members --jq '.[].login'
```

- org メンバー: conao3 / ryoppippi / tanahiro2010 / ubugeeei
- public members: ryoppippi / tanahiro2010 / ubugeeei
- org 作成日: 2026-11-29
- contributors: tanahiro2010 は 22 commits で 2 番目。open PR も複数出している

### 記事に使える切り口

- 「メンテナーの一人として」は org メンバーという事実で裏付けできる
- 公開のメンテナー一覧の文書は無いが、org メンバーと commit 数で十分

---

## 13. ファイル名検索・ファイル内容検索

**判定: 確認。**

- `docs/features/files.md`
  > Dupin searches files by name or by content through Spotlight.
  - 空の入力欄で <kbd>Space</kbd>: ファイル名検索（"Files"）
  - `in` <kbd>Space</kbd>: ファイル内容検索（"In files"）
  - 条件: `kind:pdf` / `ext:rs` / `in:~/Documents` / `modified:7d`
  - 結果は Spotlight が見つけたものから順に流れてくる。既定の表示上限は `file_limit: 200`
  - Spotlight の索引対象のみ。索引が無いディスクではその旨のヒントが出る
- `docs/features/folder-browsing.md`
  - フォルダで <kbd>⇥</kbd> を押すと中身をパネルで閲覧できる
  - `~/` や `/` で始まるパスを入力するとフォルダ閲覧に入る（Spotlight 不要）
- README / dupin.app にも "Files" / "In files" の記載あり

### 記事に使える切り口

- 「ランチャーはアプリを開くだけ」ではないことを示す機能。アプリ起動の次に置くのが自然
- ファイル名・内容とも Spotlight 依存という制約は書いておく

---

## 未確認・積み残し

- [ ] p95 3ms は公式の記載のみ。手元で latency の実測はしていない
- [ ] v0.1.0 のリリース時期・内容は未確定。記事では日付や機能を書かず「準備しているところ」に留める
- [ ] Extension の実例（QRコード生成・翻訳）が同梱の bundled extension か外部の拡張かは未確認。記事の画像は手元の `img/` のもの
- [ ] `docs/name.md` の名前の由来（読むと記事の豆知識になるが今回は未使用）

## 探したが取れなかったもの

- アプリ本体のベンチマーク結果の生値 — `latency.yml` は結果を artifact とコメントに出すが、手元では未取得

## 記事の AI 臭さのチェック（yama3133 の記事より）

参考: [AI生成記事から「AI臭さ」を抜いて、自然な形にするために試行錯誤した記録](https://qiita.com/yama3133/items/16907c517a6e745adda1)

- 本文は用言で終える（体言止めは見出しだけ）
- 冒頭で立てた疑問は結論部で答える
- 文末はですます調に揃える
- 太字は本当に重要な一握りだけ。インラインコードを逐一付けない
- 定型の締め文句を置かない
- 表は一覧性が要る場面だけ
- 禁止語: 「地味に」「コケた」「正面から」「効いていた」
