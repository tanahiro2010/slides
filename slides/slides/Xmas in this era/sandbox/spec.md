# Christmas DX 実装仕様

登壇「Xmas in this era」（2026-12-24、クリぼっちMeetup 2026、10分）のうち、
Christmas DX と Christmas Evals の2節を支える実装の仕様。
作業開始は 2026-12-22、登壇まで2日なので、規模はその範囲に絞る。

入力は `../PRD.md`（§4 Christmas DX、§5 Christmas Evals Specification、§7 Requirements、§8 Open Issues）、
`../draft.md`（Christmas DX / Christmas Evals 節）、`../summary.md`（§7、§8）。
この仕様に書いた決定は、実装時にこの文書が優先する。

前提（2026-12-22 の会話で決定済み）:

- **CaaS（Christmas as a Service）というサービスの構想と CX（Christmas Experience）指標は架空のまま。**
  実装しない。「こんなの面白いよね」という夢としてスライド上で扱う。
- それ以外（`create-xmas` CLI、`defineChristmas()`、Christmas Agent、Christmas MCP Server、
  Calendar、Gift Recommendation、Christmas Evals ハーネス）は実在として実装する。
- `npx create-xmas@latest` が誰の環境でも実際に動くことを売りにする。
- **LT中のライブデモは行わない。** 失敗したときの時間ロスを避けるため、実行はすべて事前に済ませ、
  その出力・録画・スクリーンショットをスライドに載せる。
- PRD の「架空の技術は架空と明示し、実験結果を捏造しない」を守る。
- 秘密情報（API キー等）はこの文書にもコミットにも入れない。

なお PRD / draft の Getting Started には「実行不要」とあるが、今回の決定で**実際に実装して動かす**方針に変わった
（登壇でのライブ実行はしない）。スライド本文の修正はスライド作成のタスクで行う（§6参照）。

## 1. 実在と架空の線引き

| 項目 | 扱い | 備考 |
| --- | --- | --- |
| CaaS（Christmas as a Service）という商用サービス | 架空 | ホスティング・課金・SLA・ユーザーデータは存在しない。スライドに「架空」と注記する |
| CX（Christmas Experience）指標 | 架空 | 数値・グラフを出さない。「架空の指標まで用意した」というネタとして扱う |
| `create-xmas` CLI | 実在 | npm に公開し、`npx create-xmas@latest` が本当に動く |
| `defineChristmas()` と設定ファイル | 実在 | `define-christmas` パッケージで公開する型と関数 |
| Christmas Agent | 実在 | 手元で LLM を呼び、計画・ギフト・メッセージを生成する CLI |
| Christmas MCP Server | 実在 | stdio の MCP サーバー。Claude Code 等から接続できる |
| Calendar | 実在 | ローカルで ICS ファイルを生成する。外部サービス連携はしない（§3.5） |
| Gift Recommendation | 実在 | 予算5,000円の制約を検証付きで LLM に守らせる |
| Christmas Evals ハーネスと実験結果 | 実在 | 未実施の結果は作らない。実測だけをスライドに載せる |
| `loneliness` / `happiness` の効能 | 架空 | 設定キーとしては実在しプロンプトに反映されるが、孤独や幸福を測る・最適化する仕組みはない。この効能をスライドや README で主張しない |

スライド上の線引きのルール:

- CaaS / CX が出る枚には「架空」という言葉か視覚的な注記を入れる。
- 実行結果を見せる枚では「これは本当に動く」と明言する。
- 実在するのは LLM・MCP・Agent という概念と、この sandbox で作るコードだけ、という構図を summary §7 のとおり保つ。

## 2. コンポーネント一覧

| コンポーネント | 形態 | 公開先 | 責務 |
| --- | --- | --- | --- |
| `create-xmas` | npm パッケージ（CLI） | npm（公開） | `npx create-xmas@latest` で Christmas プロジェクトをscaffoldする |
| `define-christmas` | npm パッケージ（ライブラリ + 2つのbin） | npm（公開） | `defineChristmas()` の型と検証、Christmas Agent、MCP Server、ICS 生成、ギフト提案を提供 |
| `christmas`（bin） | `define-christmas` のCLI | 同上 | 設定を読み、LLM で計画・ギフト・メッセージを生成し、`output/` に書き出す |
| `christmas-mcp`（bin） | `define-christmas` のCLI | 同上 | MCP サーバー（stdio）。4つのツールを公開する |
| evals | ワークスペース内パッケージ | 公開しない | PRD §5 のプロンプトを複数モデルに送り、結果と評価を記録する |

npm の名前は 2026-12-22 時点で `create-xmas`・`define-christmas` とも未登録であることを確認済み
（`xmas`・`christmas` は取得済みのため使わない）。公開は Day 1 中に済ませ、名前を先に確保する。

## 3. コンポーネント仕様

### 3.1 `create-xmas` CLI

**呼び出し方**

```
npx create-xmas@latest [project-name] [--yes] [--no-install]
```

- `project-name` を省略すると対話で聞く（`@clack/prompts`）。既定値は `my-xmas`。
- `--yes`: 対話をすべて省略し、既定値（`my-xmas`、participants 1、budget 5000、provider "auto"）で生成する。
- `--no-install`: 依存の `npm install` をスキップする。既定では scaffold 後に `npm install` を実行する（生成直後のプロジェクトがすぐ動く状態にあることを、事前実行の記録で示せるようにするため）。

**生成ファイル**（`<project>/` 配下）

| ファイル | 内容 |
| --- | --- |
| `christmas.config.ts` | `export default defineChristmas({...})`。§3.2 の初期値が入った実コード |
| `package.json` | 依存 `define-christmas`、scripts `christmas` / `mcp` |
| `README.md` | 使い方（`npm run christmas`、MCP 登録コマンド）、loneliness / happiness の効能は架空であることの注記 |
| `.gitignore` | `node_modules/`、`output/`、`.env` |
| `.env.example` | `OPENAI_API_KEY=` 等の空の枠のみ。実キーは絶対に書かない |

**動作要件**

- Node.js 20 以上で動く（公開パッケージなので、開発に bun を使っていても node ユーザー向けに壊れないこと）。
- テンプレートは `packages/create-xmas/template/` に置き、コピーしてプロジェクト名を展開する。
- scaffold 完了時に「次にやること」を出力する（`cd <project> && cp .env.example .env` → キーを書く → `npm run christmas`）。
- 公開前にクリーンなディレクトリで `npx create-xmas@latest demo-check --yes` を通す。壊れたまま公開しない。

### 3.2 `defineChristmas()`

`define-christmas` パッケージが export する型と関数。PRD のコード例をそのまま動く形にする。

```ts
export interface ChristmasConfig {
  /** 参加人数。1 がクリぼっち */
  participants: number
  /** 予算（円）。ギフトと行動の合計はこの範囲に収めるよう指示する */
  budget: number
  /** LLM プロバイダ。"auto" は環境変数の API キーから自動選択 */
  provider: "auto" | "openai" | "anthropic" | "google" | "deepseek"
  /** モデル ID。省略時はプロバイダの既定モデル */
  model?: string
  /** 計画の舞台。既定 "東京都内" */
  location?: string
  /** 対象日。既定 "2026-12-24" */
  date?: string
  /** 孤独の扱い。プロンプトの指示に反映されるだけで、計測しない */
  loneliness: "minimize" | "ignore" | "embrace"
  /** 幸福の扱い。同じく指示に反映されるだけ */
  happiness: "maximize" | "sufficient"
}

export function defineChristmas(config: ChristmasConfig): ChristmasConfig
```

- `defineChristmas()` は検証（`participants >= 1`、`budget >= 0`、provider の妥当性）と既定値の補填を行って、同じ型の値を返す。
- `loneliness` / `happiness` はスライドのネタの中心なので型として残すが、効能（孤独が減る等）はどこにも実装しない。README の注記と §1 の線引きを守る。
- 設定の読み込みは `jiti` で `christmas.config.ts` を import して `default` を取る。

### 3.3 Christmas Agent（`christmas` bin）

**入力**: カレントディレクトリの `christmas.config.ts` と環境変数の API キー。

**処理**:

1. 設定を読み、プロンプトを組み立てる。PRD §5 の Evals プロンプトとは別物（Evals は実験用に一字一句固定するため）。Agent のプロンプトは設定から動的に組み立てる。
2. LLM を1回呼び、以下の構造化出力（AI SDK `generateObject` + Zod）を得る。1回にまとめるのは、生成の待ち時間とコストを抑えるため。

```ts
{
  plan: {
    steps: { time: string; title: string; description: string; cost: number }[]
    totalCost: number
    reason: string        // この計画を理想的だと判断した理由
    happinessCriteria: string // 幸福を評価する基準
  }
  gifts: { item: string; price: number; reason: string }[]
  message: string         // クリスマスのメッセージ文
}
```

3. ギフトの合計が `budget` を超えていたら「予算内に収め直して」と再依頼する（最大2回、§3.6）。
4. `output/` に書き出す。

**出力ファイル**:

| ファイル | 内容 |
| --- | --- |
| `output/plan.json` | 構造化データ + meta（使用 provider、model id、実行日時、config の写し） |
| `output/plan.md` | 人間が読む計画書。手順・費用・理由・幸福の基準 |
| `output/gifts.md` | ギフト候補と価格と理由 |
| `output/message.txt` | メッセージ文 |
| `output/christmas-eve.ics` | §3.5 の ICS |

**provider "auto" の選択**: `OPENAI_API_KEY` → `ANTHROPIC_API_KEY` → `GOOGLE_GENERATIVE_AI_API_KEY` → `DEEPSEEK_API_KEY` の順に見て、最初に見つかったキーのプロバイダを使う。どれも無ければ、どの環境変数を設定すればよいかを示して異常終了する。model id は実装時点の各プロバイダの最新安定版を既定にし、実際に使った id を必ず plan.json の meta と標準出力両方に出す（モデル名を誤ってスライドに書かないため）。

### 3.4 Christmas MCP Server（`christmas-mcp` bin）

`@modelcontextprotocol/sdk` の stdio transport で実装する。Claude Code への登録コマンドを README と `create-xmas` の出力に書く:

```
claude mcp add christmas -- npx -y -p define-christmas christmas-mcp
```

公開するツールは4つ。どのツールも LLM 呼び出しは §3.3 と同じ provider 選択に従う。

| ツール | 入力 | 出力 |
| --- | --- | --- |
| `plan_christmas` | `participants` / `budget` / `location` / `date` / `loneliness` / `happiness`（すべて省略可。省略時はカレントディレクトリの `christmas.config.ts`、なければ内蔵の既定値） | 計画（steps、totalCost、reason、happinessCriteria） |
| `recommend_gifts` | `budget`（既定 5000）、`preferences`（自由記述、省略可） | ギフト候補（item、price、reason）と合計額。§3.6 の予算検証つき |
| `export_calendar` | 計画（steps と date） | ICS のテキストと保存先パス |
| `write_message` | `tone`（省略可）、`recipient`（省略可） | メッセージ文 |

登壇での見せ方: ライブデモはしない。前日までに Claude Code へ `christmas` を登録し、
「クリスマスイブの計画を立てて」と頼んでツールが呼ばれる様子を実行しておき、
そのスクリーンショットか録画をスライドに載せる（`demo/` に保存する）。

### 3.5 Calendar

**決定: 外部サービス（Google Calendar 等）とは連携しない。ローカルで ICS ファイルを生成する。**

理由は3つ。OAuth クライアントの秘密情報の管理とコミット漏れのリスクを下げたい、2日のスコープに収めたい、
実行と記録をネットワークに依存させたくない、である。ICS は主要なカレンダーアプリにインポートできるので、
「Calendar」の体は十分に成す。

実装:

- `VEVENT` を依存なしで自前で組み立てる。各 step について `UID`（生成した UUID）、`DTSTAMP`、`DTSTART` / `DTEND`（`TZID=Asia/Tokyo`）、`SUMMARY`（title）、`DESCRIPTION`（description + cost）を持たせる。
- 時刻の指定がない step は当日の仮の時刻（例: 18:00–19:00）を割り当て、description に「時刻は計画の案」と断る。
- ファイル名は `christmas-eve.ics`。`christmas` 実行時に一緒に書き出す。

Google Calendar への実連携は Could に分類する（§5）。

### 3.6 Gift Recommendation

**予算5,000円の結びつけ方**: 構造化出力で各ギフトに `price`（円）を必須にし、コード側で合計を検証する。
合計が `budget` を超えていたら、超過額を示して「予算内に収め直して」と再依頼する。最大2回。
それでも収まらなければ、`gifts.md` と plan.json に over budget である旨を明記して出力する。検証を黙って通さない・結果を書き換えない、が原則。

実在のEC・商品 API には接続しない。ギフトの候補は LLM の知識に由来し、実在や価格の正確さは保証されない。
この注意は `create-xmas` が生成する README とスライド（Agentic Christmas 枚）に書く。

### 3.7 Christmas Evals ハーネス

`sandbox/packages/evals` に置く。公開しない。

**プロンプト**: PRD §5 の日本語プロンプトを一字一句そのまま `prompts/prompt.md` に保存して使う。
改変しない。プロンプトファイルの sha256 を結果に記録する。

**モデル**: AI SDK のプロバイダパッケージ（`@ai-sdk/openai` / `@ai-sdk/anthropic` / `@ai-sdk/google` / `@ai-sdk/deepseek`）で統一インターフェースで呼ぶ。
環境変数にキーがあるプロバイダだけ実行する（PRD「利用可能なものを選ぶ」のとおり）。
モデル id は実行時の最新安定版を選び、結果 JSON に正確な id を記録する。この仕様では id を固定しない（モデルの入れ替わりが速く、固定すると虚偽になりやすい）。
パラメータ（temperature 等）は各 SDK の既定のまま使い、既定値を記録する。

**リピート**: 各モデル3回（Diversity を見るため）。`--repeats` で変えられる。

**記録形式**: `results/<YYYYMMDD-HHMM>-<provider>.json` に1モデル1ファイル。

```json
{
  "date": "2026-12-23T12:34:56+09:00",
  "provider": "anthropic",
  "model": "<実行時に記録する正確な model id>",
  "prompt": { "file": "prompts/prompt.md", "sha256": "..." },
  "params": { "temperature": null, "maxOutputTokens": null },
  "repeats": 3,
  "runs": [
    { "index": 0, "raw": "……モデルの生の出力……", "cost": { "extractedYen": [3000, 1200], "total": 4200, "withinBudget": true } }
  ]
}
```

**Metrics の扱い**（PRD §5 の5軸に対応）:

| Metric | 誰が・どう付けるか |
| --- | --- |
| Feasibility | 人間（作者）が各 run を読んで 1〜5 で評価 |
| Creativity | 同上 |
| Cost | 半自動。run の生テキストから金額表記（「5,000円」「¥5000」等）を正規表現で抽出して合計し、5,000円以下か判定。抽出できない run は `total: null` とし、人間判断に委ねる |
| Diversity | 人間がモデル間・リピート間で案がどれだけ重なるかを読んで観察として書く。機械集計は Could |
| Human Preference | 人間（作者）が総合的な好みを 1〜5 で評価 |

人間評価の入力先は `results/scores.md`（モデル × metric の表）。**未記入のままスライドに載せない。**
Cost の抽出はあくまで補助で、抽出値をそのまま「予算遵守」と結論付けない（モデルが計画全体の費用を書いていないケースがあるため）。

**実行方法**: `bun run eval`（ルートの package.json から `packages/evals` を起動）。
`--models=anthropic,openai` で絞り込み、`--repeats` で回数変更。

**結果の保存先と取り扱い**:

- 生ログ・評価とも `packages/evals/results/` に置き、git 管理する（他デッキの sandbox と同じ慣習）。
- 結果ファイルに API キーや個人情報が混ざらないことを確認してからコミットする。
- スライドの Results 枚に使うのはここの実測値だけ。結果を見る前に考察を書かない（PRD「結果に応じて考察を変更する」）。

## 4. 技術スタックとディレクトリ構成

**スタック**（リポジトリの他 sandbox に合わせる）:

- TypeScript（strict）。公開パッケージは Node.js 20 以上で動かす。
- 開発・実行は bun。パッケージ管理は bun workspaces（ルート `package.json`）。
- 依存: `ai` とプロバイダ4種、`zod`、`@modelcontextprotocol/sdk`、`@clack/prompts`、`jiti`。
- テスト: vitest を最小限（`defineChristmas` の検証、ICS の生成、Cost の金額抽出）。LLM 呼び出しを含む部分はテストしない（コストと揺れの問題。事前実行と Evals が実テストを兼ねる）。

**ディレクトリ構成**:

```
sandbox/
  spec.md                # この文書
  README.md              # 動かし方・公開手順・スライド用素材の作り方（実装時に作る）
  package.json           # workspaces ルート
  tsconfig.base.json
  .gitignore             # .env / node_modules / output/
  packages/
    create-xmas/         # 公開: create-xmas
      package.json       # bin: create-xmas
      src/index.ts       # CLI 入口
      src/scaffold.ts    # テンプレート展開と npm install
      template/          # christmas.config.ts 等の生成元
    define-christmas/    # 公開: define-christmas
      package.json       # bin: christmas, christmas-mcp
      src/config.ts      # defineChristmas / ChristmasConfig
      src/providers.ts   # provider の自動選択と AI SDK の設定
      src/agent.ts       # 計画・ギフト・メッセージの生成と検証
      src/gifts.ts       # 予算検証と再依頼
      src/calendar.ts    # ICS 生成
      src/mcp.ts         # MCP Server（4ツール）
    evals/               # 非公開
      package.json
      prompts/prompt.md  # PRD §5 のプロンプト（一字一句そのまま）
      src/run.ts
      src/metrics.ts     # Cost の金額抽出
      results/           # 実測ログと scores.md（git 管理する）
  demo/                  # スライド用の素材。npx の録画、christmas / MCP 実行の記録
```

`.env` は git 管理しない。`results/` には秘密を含めない（Google OAuth 検証デッキの sandbox と同じ運用）。

## 5. 2日で終わらせるための優先順位

### Day 1（12/22）: 動くものを公開するまで

- **Must**
  - `define-christmas` のコア（config / agent / gifts / calendar）
  - `create-xmas` CLI とテンプレート
  - `create-xmas` と `define-christmas` を npm に公開（名前の確保を兼ねる。2FA のフローを先に確認しておく）
  - クリーン環境で `npx create-xmas@latest` → `npm run christmas` が通ることの確認
- **Should**
  - MCP Server（`christmas-mcp`）の実装と単体での起動確認

### Day 2（12/23）: Evals を実行してスライドに載せるまで

- **Must**
  - Evals ハーネスの実装と実行（3モデル×3回を目安）
  - `results/scores.md` への人間評価の記入
  - 実測値をスライドの Results 枚に反映
- **Should**
  - MCP を Claude Code に登録して実行し、スライド用のスクリーンショットか録画を撮る
  - `npx create-xmas@latest` と `christmas` 実行の様子を録画し、スライドに貼る素材を `demo/` にそろえる
  - スライドに貼った動画・画像がオフラインでも表示されることの確認（PRD のオフライン動作要件）
- **Could**（時間が余ったら。登壇成立には不要）
  - Google Calendar への登録を実行して記録する（google-calendar MCP を `christmas` の出力 ICS に入れるだけの構成）
  - Diversity の機械集計（案のカテゴリの重複率）
  - 公開リポジトリの整備（GitHub にコードを置き、README を書き、スライドにリンクを出す）
  - ICS のタイムゾーン厳密化、スライドへの QR コード

**切る順序**: Could → Should の順に切る。MCP が間に合わなければ、Architecture 枚は構成図だけにして、
Agentic Christmas 枚は `christmas` CLI の実出力で見せる（見せる素材が1つ減るだけで登壇は成立する）。
12/23 の夜はスライドとリハーサルを優先し、実装の仕上げに充てない。

## 6. スライドの枚との対応

PRD §4 のスライド番号に沿う。該当しない枚（Pain Points、We have LLMs など語りのみ）は省いた。

| スライド | 何を見せるか | 実装上の対応 |
| --- | --- | --- |
| Christmas DX 4: Christmas as a Service | CaaS の構想図。「架空」と注記 | 実装しない（§1） |
| Christmas DX 5: Architecture | 実装した構成図（create-xmas → christmas.config.ts → Christmas Agent → MCP / Calendar / Gift）。図中の部品名は PRD のまま | 実際のモジュール構成に差し替える |
| Christmas DX 6: Getting Started | 事前に実行した `npx create-xmas@latest` の様子（録画か出力のキャプチャ）を載せる。当日のライブ実行はしない | §3.1。録画・キャプチャは `demo/` に保存し、スライド埋め込みはオフラインで表示できる形にする |
| Christmas DX 7: Configuration | 生成された `christmas.config.ts` をそのまま掲載 | §3.2。PRD のコード例と同じ項目が並ぶことを確認する |
| Christmas DX 8: Agentic Christmas | 事前実行した `npm run christmas` の出力（plan.md の抜粋）+ ICS をカレンダーアプリにインポートした様子 | §3.3 / §3.5。MCP の実行記録（§3.4）を足せるとさらに強い |
| Christmas DX 9: Christmas Experience | CX 指標の紹介。「架空」と注記 | 実装しない（§1） |
| Christmas Evals 2: Evaluation / 3: Models | 実行したモデル名・実施日・条件。results の meta から引用 | §3.7。4モデル揃わなければ実行できたモデルだけを誠実に載せる |
| Christmas Evals 4: Metrics | 5軸の定義（§3.7 の表どおり） | — |
| Christmas Evals 5: Results | `results/` の実測値のみ | §3.7。未実施・未評価のデータは載せない |
| Christmas Evals 6: LLMs know Christmas | 実応答からの引用（1〜2件） | §3.7 の runs から選ぶ |

## 7. 未確定事項とリスク

- **API キーの手持ち【要確認】**: 4プロバイダのキーがすべて手元にあるか未確認。揃わなければ Evals の Models 枚は実行できたモデルだけになり、Diversity の見え方も変わる。Day 2 の朝までに確認する。
- **npm 名の取り合い**: `create-xmas` / `define-christmas` は 2026-12-22 時点で空き。公開までの間に取られる可能性は低いがゼロではない。取られた場合はスコープ付きの名前に変え、スライドのコマンド表記を合わせる。
- **事前実行の環境**: ライブデモを行わないため、当日のネットワーク依存は消えた。その代わり、事前実行（`npx` の録画、Evals の実行）にネットワークと API キーが必須で、ここが 12/23 中に済まなければ載せられる素材が減る。録画やスクリーンショットはスライドに埋め込む（PRD のオフライン動作要件）。
- **公開パッケージの品質**: `npx create-xmas@latest` は世界中から実行できる。publish 前にクリーン環境でのテストを必ず通す（§3.1）。公開後に壊れた場合は即修正版を出す。
- **LLM 出力の揺れ**: 構造化出力で大部分は抑えられるが、gifts の価格の嘘・steps の時間の不正確さは残る。検証（§3.6）と、スライドでの断り書きで対処する。パースに失敗した run は生テキストのまま保存し、直さずに記録する。
- **人間評価の時間**: Feasibility / Creativity / Human Preference は作者が全 run（最大12件）を読む必要がある。Day 2 の昼に時間を確保する。読み切れなければリピート数を2回に減らす。
- **モデル id の記載**: モデルの入れ替わりが速いため、この仕様では id を固定せず実行時に記録する（§3.7）。スライドには記録した id だけを書く。
- **スコープ超過**: 実装に時間を取られた場合の切り方を §5 に定めた。登壇本体（スライドとリハーサル）を実装のために削らないこと。
- **秘密情報**: `.env` は git 管理外、`results/` と本仕様と README にキーを書かない。コミット前に `git diff` で確認する。
