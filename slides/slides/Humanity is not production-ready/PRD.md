# PRD — Humanity is not production-ready

## 1. Overview

AIの破局的リスクと確率推定の不確実性を、ソフトウェアエンジニアリングの観点から考察するLightning Talk。

独自のモンテカルロシミュレーター「Unlimited Future Works」を開発し、無数の仮想的な未来を可視化する。その結果と限界を通じて、AI Safetyと不確実性下におけるエンジニアリングの重要性を伝える。

| 項目 | 内容 |
| --- | --- |
| 発表タイトル | Humanity is not production-ready. |
| シミュレーター名 | Unlimited Future Works |
| 略称 | UFW |
| リポジトリ名 | unlimited-future-works |
| 発表形式 | Lightning Talk |
| 発表時間 | 5分 |
| スライド枚数 | 制限なし |
| 想定聴衆 | GDG参加者・ソフトウェアエンジニア・AI開発者 |
| 発表言語 | 日本語 |
| キャッチコピー | A million possible futures. Only one reality. |
| ライセンス | MIT（暫定） |

## 2. Background

AIの急速な発展に伴い、AIが人類社会に与える長期的なリスクについて議論が行われている。

その中でも、AIによる人類絶滅や不可逆的な破局の可能性を表す概念として、p(doom)が存在する。

Anthropicの研究者をはじめとするAI研究者は、このようなリスクについてさまざまな確率推定を提示している。

しかし、これらの確率は実測値ではなく、研究者の知見や仮定に依存する主観的な推定であり、提示された数値だけで未来を判断することはできない。

本発表では、これらの確率推定をシミュレーションによって可視化し、以下の問いを考察する。

- AIによる破局的リスクの確率とは何を意味するのか。
- シミュレーションによって何が分かり、何が分からないのか。
- 計算の精度と予測の妥当性はどのように異なるのか。
- 不確実なリスクに対してエンジニアリングは何ができるのか。
- ロールバックできない本番環境において、安全性をどう考えるべきなのか。

## 3. Goals / Non-Goals

### 3.1 Goals

- AI Safetyという抽象的なテーマをエンジニアにとって身近な問題に置き換える。
- モンテカルロ法によって確率推定を直感的に可視化する。
- 確率推定そのものが持つ不確実性を表現する。
- 計算の精度と予測の妥当性の違いを示す。
- SREやProduction Readinessの考え方とAI Safetyを関連付ける。
- 技術的な面白さとユーモアを両立した発表を行う。
- 発表後も利用できるシミュレーターをOSSとして公開する。

### 3.2 Non-Goals

- 実際の人類絶滅確率を算出すること。
- 特定のAI企業や研究者の予測を証明、あるいは否定すること。
- 具体的な破局の発生経路や破壊手段を再現すること。
- AIの危険性を過度に強調し、恐怖を煽ること。
- AI Safetyの包括的な解説を行うこと。
- 科学的な根拠が存在しない数値を事実として提示すること。

## 4. Core Concept

人類社会を、ソフトウェアエンジニアリングにおける本番環境に見立てる。

| Software Engineering | AI Safetyにおける比喩 |
| --- | --- |
| Production Environment | 人類社会 |
| Deployment | AIの社会実装 |
| CI / Testing | AIの安全性評価 |
| Observability | AIの挙動の監視 |
| Incident Management | リスクへの対応 |
| Production Readiness Review | 社会実装前の安全性評価 |
| Rollback | 不可逆的な結果に対しては利用不能 |
| Staging Environment | 限定的な検証環境 |

これらの対応関係は厳密な定義ではなく、発表を通じて用いる比喩である。

発表全体をProduction Readiness Reviewおよび架空のインシデント調査レポートとして構成する。

中心となるメッセージは以下の通り。

> Humanity is not production-ready.
>
> And yet, we're already in production.

## 5. Unlimited Future Works

### 5.1 Product Overview

Unlimited Future Works（以下、UFW）は、確率モデルに基づいて多数の仮想的な未来をサンプリングし、その結果をリアルタイムに可視化するWebアプリケーションである。

単純な確率試行に加え、推定値そのものの不確実性や、異なるモデル間の結果の差異を可視化する。

### 5.2 Branding

- Product Name: Unlimited Future Works
- Repository: unlimited-future-works
- Tagline: A million possible futures. Only one reality.
- Description: An experimental reliability dashboard for humanity.
- License: MIT（暫定）

Unlimited Future Worksという名称は、無数の仮想的な未来を生成するというシミュレーターの性質を表現する。

### 5.3 Design Philosophy

UFWは未来予測エンジンではなく、仮定された未来の可視化エンジンである。

シミュレーションの結果と入力された仮定を明確に区別し、どれほど精密な計算結果であっても、モデル自体の妥当性は保証されないことを示す。

> We simulate assumptions, not reality.

## 6. Simulation Models

### 6.1 Fixed Probability Model

固定された確率 p に基づき、独立したベルヌーイ試行を実施する。

$$
X_i \sim \operatorname{Bernoulli}(p)
$$

$$
\hat{p} = \frac{1}{N}\sum_{i=1}^{N}X_i
$$

各試行は、対象期間における仮想的な結果を表現する。

- 0: 対象とする破局的事象が発生しない
- 1: 対象とする破局的事象が発生する

具体的な発生経路や破壊手段はモデル化しない。

#### Parameters

| Parameter | Default | Description |
| --- | --- | --- |
| probability | 0.1 | 仮定されたp(doom) |
| horizon | 10 | 対象期間（年） |
| iterations | 1000000 | 試行回数 |
| seed | 42 | 疑似乱数生成器のSeed |

対象期間は入力確率の意味を明示するためのメタデータとする。

対象期間の変更だけで確率を自動的に変化させてはならない。

10%という初期値はシミュレーション用の仮定であり、実際のリスクを示すものではない。

### 6.2 Probability Distribution Model

固定された確率ではなく、確率そのものを確率変数として扱う。

$$
P \sim \operatorname{Beta}(\alpha,\beta)
$$

$$
X \mid P \sim \operatorname{Bernoulli}(P)
$$

Beta分布の平均は以下の式で表される。

$$
\mu = \frac{\alpha}{\alpha+\beta}
$$

平均値と集中度を用いてパラメーターを設定できるようにする。

$$
\alpha = \mu \kappa
$$

$$
\beta = (1-\mu)\kappa
$$

- mu: 平均となる確率
- kappa: 分布の集中度

集中度が大きいほど、確率分布は平均値付近に集中する。

集中度が小さいほど、確率分布の不確実性は大きくなる。

#### Parameters

| Parameter | Default |
| --- | --- |
| mean | 0.1 |
| concentration | 50 |
| alpha | 5 |
| beta | 45 |

#### Validation

- mean は 0 より大きく 1 より小さい（開区間）。
- concentration は 0 より大きい。

固定確率モデルは確率0と1を許すが、Beta分布モデルは平均が0または1のとき α または β が0になり、分布が定義できない。
このため、端点は入力時にバリデーションエラーとする。黙って0や1、NaNを返してはならない。

#### Sampling Strategy

確率推定の不確実性と、個々の試行における確率的な変動を区別するため、階層的なサンプリングを行う。

1. 仮想的な確率モデルごとにBeta分布から確率をサンプリングする。
2. サンプリングした確率に基づき、複数のベルヌーイ試行を実行する。
3. モデルごとの結果を集計する。
4. モデル間の差異と、モデル内部の試行結果の変動を区別して表示する。

各ベルヌーイ試行のたびに独立した確率をサンプリングするだけでは、確率推定そのものの不確実性が集計結果から見えにくくなるため、階層的な構造を採用する。

なお、Beta分布のパラメーターは説明用の仮定とする。

観測データによる更新を行わないため、本機能をベイズ推定の結果として扱ってはならない。

### 6.3 Convergence Analysis

試行回数を増やした場合に、シミュレーション結果が入力確率へ収束していく様子を可視化する。

以下の試行回数を比較可能にする。

- 10
- 100
- 1,000
- 10,000
- 100,000
- 1,000,000

固定確率モデルにおける標準誤差は以下の式で表される。

$$
SE = \sqrt{\frac{p(1-p)}{N}}
$$

試行回数を増やすことで、モンテカルロ法におけるサンプリング誤差を小さくできる。

一方で、入力確率そのものの妥当性は改善されない。

この機能は発表における重要な伏線となる。

### 6.4 Sensitivity Analysis

異なる入力条件に対して、シミュレーション結果がどの程度変化するかを比較する。

比較対象は以下とする。

- 入力確率
- 確率分布の集中度
- 試行回数
- Random Seed
- 仮想的なリスク低減率

安全対策の効果については実測値を使用せず、純粋な仮定として扱う。

### 6.5 Model Transparency

すべてのシミュレーション結果について、以下の情報を確認できるようにする。

- 使用した確率モデル
- 入力パラメーター
- 試行回数
- Random Seed
- 乱数生成器のアルゴリズム
- 対象期間
- シミュレーションエンジンのバージョン
- モデルの仮定
- モデルの限界

## 7. Functional Requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-01 | モンテカルロシミュレーション | P0 |
| FR-02 | 最大100万回の試行 | P0 |
| FR-03 | Seed付き疑似乱数生成 | P0 |
| FR-04 | 確率パラメーターの変更 | P0 |
| FR-05 | 仮想的な未来のグリッド表示 | P0 |
| FR-06 | 試行結果のリアルタイム表示 | P0 |
| FR-07 | 試行回数による収束グラフ | P0 |
| FR-08 | Beta分布による不確実性表現 | P1 |
| FR-09 | 複数モデルの比較 | P1 |
| FR-10 | 感度分析 | P1 |
| FR-11 | シミュレーション結果のJSON出力 | P2 |
| FR-12 | URLによる設定の共有 | P2 |
| FR-13 | Presentation Mode | P0 |
| FR-14 | 入力仮定・モデルの限界の表示 | P0 |
| FR-15 | シミュレーションの中断・再実行 | P0 |
| FR-16 | デモ用プリセット | P0 |
| FR-17 | 確率分布の可視化 | P1 |
| FR-18 | オフラインでの実行 | P0 |

### Priority Definition

- P0: 発表までに必須となる機能。
- P1: 発表までの実装が望ましい機能。
- P2: 発表後の実装でも問題ない機能。

## 8. UI / UX Requirements

### 8.1 Design Direction

UIはGrafanaなどの監視ダッシュボードや、Production Readiness Reviewを参考に設計する。

- Dark Theme
- Monospace Typography
- High Contrast
- Minimal Animation
- Real-time Statistics
- Infrastructure Monitoring Aesthetics

過度なSF風の演出は避け、実際の監視ツールとして存在していても違和感のないUIを目指す。

### 8.2 Dashboard Layout

```text
+------------------------------------------------------------+
| Unlimited Future Works                    MODEL STATUS     |
| Humanity Reliability Dashboard                             |
+------------------------------------------------------------+
| SIMULATED FUTURES | ASSUMED P(DOOM) | SIMULATED SURVIVAL    |
| 1,000,000         | 10.00%          | 90.02%                |
+------------------------------------------------------------+
|                                                            |
|                    FUTURE VISUALIZATION                    |
|                                                            |
|                    Canvas-based Grid                       |
|                                                            |
+------------------------------------------------------------+
| CONVERGENCE CHART          | PROBABILITY DISTRIBUTION      |
|                            |                               |
+------------------------------------------------------------+
| Simulation Parameters                                      |
|                                                            |
| Probability   Iterations   Seed   Model                    |
| [ 10% ]       [ 1000000 ]  [42]   [Fixed Probability]      |
|                                                            |
| [Run Simulation]  [Stop]  [Reset]                          |
+------------------------------------------------------------+
| MODEL LIMITATIONS:                                         |
| This simulation visualizes assumptions, not predictions.   |
+------------------------------------------------------------+
```

表示されている数値はUI設計用のサンプルであり、実測結果ではない。

### 8.3 Dashboard Metrics

- Simulated Futures
- Completed Iterations
- Assumed P(Doom)
- Simulated Outcome Frequency
- Simulated Survival Frequency
- Sampling Error
- Forecast Horizon
- Random Seed
- Execution Time
- Model Status

### 8.4 Future Visualization

仮想的な未来をグリッドとして表示する。

- Green: 対象とする破局的事象が発生しなかった試行
- Red: 対象とする破局的事象が発生した試行
- Gray: 未計算または未表示の試行

色のみで状態を区別せず、凡例、数値、必要に応じてパターンを併用する。

最大100万件の試行をDOM要素として生成してはならない。

Canvas APIを使用し、表示領域に応じてサンプリングまたは集約を行う。

可視化対象が全試行の一部である場合は、その旨を明示する。

### 8.5 Presentation Mode

LT中のライブデモに最適化した表示モードを提供する。

- 大きなタイポグラフィ
- パラメーターの簡略表示
- 全画面表示
- 不要なナビゲーションの非表示
- デモ用プリセット
- キーボードショートカット
- プロジェクターでの視認性
- モデルの仮定および限界の常時表示

### 8.6 Demo Presets

以下のプリセットを提供する。

#### Baseline

- Probability: 10%
- Iterations: 1,000,000
- Seed: 42

#### Low Probability

- Probability: 1%
- Iterations: 1,000,000
- Seed: 42

#### High Probability

- Probability: 25%
- Iterations: 1,000,000
- Seed: 42

#### Uncertain Estimate

- Model: Beta Distribution
- Mean: 10%
- Concentration: 20

#### Concentrated Estimate

- Model: Beta Distribution
- Mean: 10%
- Concentration: 200

すべてのプリセットは説明用の仮定である。

## 9. Technical Requirements

### 9.1 Technology Stack

| Layer | Technology |
| --- | --- |
| Language | TypeScript |
| Build Tool | Vite |
| Frontend | React |
| Styling | Tailwind CSS |
| Visualization | Canvas API / SVG |
| Computation | Web Workers |
| Random Number Generation | Seeded PRNG |
| Testing | Vitest |
| Package Manager | Bun |
| Hosting | Cloudflare Pages |
| CI/CD | GitHub Actions |

技術スタックは暫定案とし、実装時に必要に応じて変更可能とする。

バックエンドは不要とし、すべての計算をクライアントサイドで完結させる。

### 9.2 Architecture

```mermaid
flowchart TD
    UI[React Dashboard]
    Controller[Simulation Controller]
    Worker[Web Worker]
    Engine[Simulation Engine]
    PRNG[Seeded PRNG]
    Model[Probability Model]
    Aggregator[Result Aggregator]
    Renderer[Canvas Renderer]
    Charts[Statistics and Charts]
    Export[Result Export]

    UI --> Controller
    Controller --> Worker
    Worker --> Engine
    Engine --> PRNG
    Engine --> Model
    Engine --> Aggregator
    Aggregator --> Controller
    Controller --> Renderer
    Controller --> Charts
    Controller --> Export
```

### 9.3 Directory Structure

```text
unlimited-future-works/
├── src/
│   ├── components/
│   │   ├── dashboard/
│   │   ├── charts/
│   │   └── controls/
│   ├── simulation/
│   │   ├── engine.ts
│   │   ├── models/
│   │   │   ├── fixed.ts
│   │   │   └── distribution.ts
│   │   ├── statistics.ts
│   │   ├── random.ts
│   │   └── types.ts
│   ├── workers/
│   │   └── simulation.worker.ts
│   ├── hooks/
│   ├── presentation/
│   └── App.tsx
├── tests/
├── slides/              # 同一リポジトリに置くかは未決（§19）
├── public/
├── README.md
├── PRD.md
├── LICENSE
└── package.json
```

### 9.4 Implementation Principles

- シミュレーションエンジンをUIから分離する。
- 確率モデルを交換可能な設計にする。
- シミュレーションエンジンをReactに依存させない。
- 計算処理をWeb Workerに分離する。
- 大量の試行結果をReact Stateに保持しない。
- TypedArrayなどを利用してメモリ使用量を抑える。
- WorkerとMain Thread間の通信を必要最小限にする。
- プログレス通知の頻度を制限する。
- 数学モデルを独立してテスト可能にする。
- 同一実装・同一設定・同一Seedで結果を再現可能にする。
- 乱数列は1回の実行につき1本とし、チャンク分割や進捗通知の間隔で結果を変えない（再シードしない）。
- Workerを複数に分割する場合は、分割方法を設定の一部として固定し、結果の再現条件に含める。
- 乱数生成器は、単一Seedの結果ではなく多数Seedの平均で偏りがないことを確認したものを採用する。

## 10. Non-Functional Requirements

| Category | Requirement |
| --- | --- |
| Performance | 100万回の固定確率試行を目標1秒以内で処理する |
| Responsiveness | 計算中もUI操作を阻害しない |
| Reproducibility | 同一実装（乱数生成器のアルゴリズムとエンジンのバージョンを含む）・設定・Seedで同一結果を生成する。実装が異なれば同じSeedでも結果は異なる |
| Accessibility | 色だけで結果を区別しない |
| Privacy | 外部へのデータ送信を必要としない |
| Availability | ローカル環境でも動作する |
| Testability | 数学モデルをUIから独立して検証できる |
| Presentation | プロジェクターでも視認可能なUI |
| Transparency | 入力条件とモデルの限界を常に確認できる |
| Maintainability | 確率モデルを独立して追加・変更できる |

パフォーマンス目標は実測値ではない。

発表に使用する端末でベンチマークを実施し、必要に応じて調整する。

## 11. Presentation Design

### 11.1 General Requirements

- 発表時間は5分。
- スライド枚数に制限を設けない。
- スライド枚数を理由に情報を詰め込まない。
- 原則として1スライド1メッセージとする。
- 内容に応じてスライドを自由に分割する。
- スライド枚数ではなく、発表全体の所要時間で管理する。
- ライブデモを含む発表を想定する。
- 技術的な正確性とエンターテインメント性を両立する。

### 11.2 Visual Design

- Aspect Ratio: 16:9
- Theme: Dark
- Background: #0D1117 / #080808
- Primary Text: #E6EDF3
- Secondary Text: #8B949E
- Accent Green: #34D399
- Accent Red: #F87171
- Accent Yellow: #FBBF24

ターミナル、監視ダッシュボード、インシデントレポートを参考にデザインする。

通常の説明スライドと、強調したいメッセージだけを表示するタイポグラフィ中心のスライドを組み合わせる。

### 11.3 Narrative Structure

| Section | Content | Estimated Duration |
| --- | --- | --- |
| Alert | AIによる破局的リスクの問題提起 | 35秒 |
| Investigation | p(doom)と確率推定の性質 | 35秒 |
| Unlimited Future Works | シミュレーターの紹介とライブデモ | 100秒 |
| Known Limitations | モデルの限界と自己反論 | 50秒 |
| Production Readiness Review | AI Safetyとエンジニアリング | 50秒 |
| Conclusion | タイトルへの回帰 | 30秒 |

時間配分は暫定とする。

§12.1 Opening は Alert の時間に、§12.5 Plot Twist は Known Limitations の時間に含める（暫定）。

各セクションにおけるスライド枚数は自由とする。

## 12. Presentation Narrative

### 12.1 Opening

タイトルを表示する。

> Humanity is not production-ready.

聴衆に対して、本番環境へのデプロイ時に確認する項目を問いかける。

想定するナレーション：

> 皆さん、本番環境にデプロイするとき、何を確認しますか？
>
> テストは通っているか。
> 監視はできているか。
> 障害が起きたとき、ロールバックできるか。
>
> では、僕たちが現在進めているAIの開発についてはどうでしょうか。

ここから、人類社会を本番環境として捉える発表のコンセプトへと接続する。

### 12.2 Alert

Anthropicの関係者（CEO、研究者など）によるAIの長期的な破局的リスクに関する発言を紹介する。

発言者の肩書きは「研究者」と一括りにせず、一次情報に書かれた役職をそのまま記載する（例：CEOを研究者と呼ばない）。

スライドでは以下の情報を明示する。

- 発言者
- 発言日時
- 所属および役職
- 発言の原文
- 対象となるリスクの定義
- 対象期間
- 情報源
- 個人の見解か、組織としての公式見解か

発表資料を作成する際には、必ず一次情報を確認する。

確認できない数値や発言を引用してはならない。

また、異なる定義を持つリスク推定を同一のものとして扱わない。

### 12.3 Investigation

p(doom)について説明する。

- p(doom)とは何か。
- なぜ研究者によって数値が異なるのか。
- なぜ実測値として扱うことができないのか。
- 確率推定と確定的な予測はどのように異なるのか。

想定するナレーション：

> ところで、仮に10%という数字を採用した場合、
> それはエンジニアにとってどのような意味を持つのでしょうか。
>
> 数字だけではあまり実感が湧きません。
>
> ということで、シミュレーターを作りました。

### 12.4 Unlimited Future Works — Reveal

シミュレーター名を表示する。

> Unlimited Future Works.

続いてキャッチコピーを表示する。

> A million possible futures.
>
> Only one reality.

シミュレーターの概要およびモンテカルロ法を紹介する。

ライブデモでは、以下の順序で操作する。

1. 固定確率モデルを選択する。
2. 仮定された確率を10%に設定する。
3. 100万回のシミュレーションを実行する。
4. 試行結果の可視化を確認する。
5. 試行回数による収束を確認する。
6. 入力確率を変更し、結果の変化を確認する。
7. 実装済みの場合はBeta分布モデルへ切り替える。
8. 平均値が同一でも、仮定された不確実性が異なることを示す。

実装の紹介では、以下の技術に言及する。

- Monte Carlo Method
- Seeded PRNG
- Web Workers
- Canvas API
- Probability Distribution
- Sensitivity Analysis

技術の詳細をすべて説明する必要はない。

発表の主題を損なわない範囲で、実装上の工夫を紹介する。

### 12.5 Plot Twist

十分に説得力のある数式、グラフ、ダッシュボードを提示した後、次の問いを投げかける。

> で、未来は予測できたのか？

次のスライドには以下のメッセージのみを表示する。

> No.

モンテカルロ法による計算精度と、モデルの予測能力の違いを説明する。

$$
\text{Numerical Precision}
\neq
\text{Predictive Accuracy}
$$

試行回数をどれだけ増やしても（UFWの上限は100万回）、入力確率そのものの妥当性は保証されない。

想定するナレーション：

> 100万回シミュレーションしました。
>
> しかし、このシミュレーターは最初に入力した10%が
> 正しいことを何一つ証明していません。
>
> 僕たちが精密に計算したのは、あくまで仮定です。
>
> 未来ではありません。

この自己反論を発表の中核とする。

### 12.6 Known Limitations

シミュレーションの限界を整理する。

- 入力確率が実測値ではない。
- 確率分布が説明用の仮定である。
- 実際の未来は独立したベルヌーイ試行として観測できない。
- 試行回数を増やしてもモデル自体の誤りは解消されない。
- サンプリング誤差とモデルの不確実性は異なる。
- 精密な数値は科学的な妥当性を保証しない。
- AIの発展や社会の変化を忠実に再現するものではない。

不確実性を認めることは、リスクを無視することでも、特定の予測を事実として受け入れることでもない。

### 12.7 Production Readiness Review

不確実な状況においても安全性を向上させるためのエンジニアリングについて説明する。

具体的には、以下のアプローチを紹介する。

- Safety Evaluation
- Continuous Monitoring
- Staged Rollout
- Independent Review
- Human Oversight
- Incident Response
- Formal Verification

形式検証については、形式化された仕様や検証対象の性質に対して適用可能な手法として紹介する。

これらの方法がAIのあらゆるリスクを解消できるという主張は行わない。

Production Readiness Reviewを模したスライドを表示する。

```text
PRODUCTION READINESS REVIEW

System: Humanity

Staging Environment     LIMITED
Rollback                NOT GUARANTEED
Disaster Recovery       NOT GUARANTEED
Safety Evaluation       IN PROGRESS
Observability           IN PROGRESS
Risk Assessment         UNCERTAIN

STATUS: NOT PRODUCTION-READY
```

これは発表上の比喩であり、実際の安全性監査の結果ではない。

### 12.8 Ending

Unlimited Future Worksのコンセプトを再提示する。

以下のメッセージを、独立したスライドとして順に表示する。

> We can simulate a million futures.

> Yet, we cannot roll back reality.

> Humanity is not production-ready.

最後に以下のメッセージを表示する。

> And yet,
> we're already in production.

余計な説明を加えず、発表を終了する。

## 13. Testing Requirements

### 13.1 Unit Testing

| Test Case | Expected Result |
| --- | --- |
| 確率0% | 対象となる事象がすべての試行で発生しない |
| 確率100% | 対象となる事象がすべての試行で発生する |
| 同一Seed・同一設定 | 同一結果を生成する |
| 確率が0未満 | バリデーションエラー |
| 確率が1より大きい | バリデーションエラー |
| 確率がNaN | バリデーションエラー |
| 試行回数0 | バリデーションエラー |
| 試行回数が負数 | バリデーションエラー |
| 試行回数が非整数 | バリデーションエラー |
| 不正なBeta分布パラメーター | バリデーションエラー |
| Beta分布の平均が0または1 | バリデーションエラー |
| Beta分布の集中度が0以下 | バリデーションエラー |
| 境界値（0と1未満の最大値）だけを返す乱数生成器 | 確率0で全試行0、確率1で全試行1（判定は `u < p`） |
| チャンク幅・進捗通知の間隔を変更 | 同一Seedで同一結果 |
| 大量試行 | 統計的に許容される範囲で入力確率に収束する |

統計的なテストでは、試行結果が入力確率と完全に一致することを要求しない。

「統計的に許容される範囲」は、標準誤差の3倍以内を基準とする。

- 標準誤差の式の検証は p=0.1 だけでなく p=0.5 も使う（p=0.1 では誤った式 √(p/N) との差が小さく、見分けられない）。
- 単一Seedの3SE判定は、0.001程度の偏りを約6割しか検出できない。偏りの検出には多数Seedの平均を用いる。

### 13.2 Integration Testing

- Workerの起動および終了
- Workerとのメッセージ通信
- シミュレーションの中断
- シミュレーションの再実行
- 実行中のパラメーター変更
- モデルの切り替え
- プログレス通知
- 結果の集計
- 古い実行結果の破棄
- Canvasへの描画

### 13.3 Performance Testing

以下の試行回数についてベンチマークを実施する。

- 1,000
- 10,000
- 100,000
- 1,000,000

計測対象は以下とする。

- Simulation Execution Time
- End-to-End Execution Time
- Rendering Time
- Memory Usage
- Main Thread Responsiveness

### 13.4 Presentation Testing

- プロジェクターでの視認性
- 全画面表示
- オフライン環境での動作
- デモ用プリセットの動作
- キーボード操作
- 発表中の画面切り替え
- 5分以内での発表完了

## 14. Error Handling

以下のエラーを適切に処理する。

- Invalid Parameters
- Worker Initialization Failure
- Worker Execution Failure
- Simulation Cancellation
- Unsupported Browser Features
- Rendering Failure

エラー発生時には、可能な限りアプリケーション全体をクラッシュさせず、再実行可能な状態を維持する。

ライブデモ中にシミュレーターが動作しない場合に備え、事前に計測した結果とスクリーンショットを発表資料に用意する。

## 15. Deliverables

- Unlimited Future Works Web Application
- Public GitHub Repository
- Simulation Engine
- Unit Tests
- Integration Tests
- Performance Benchmark
- English README
- LICENSE
- LT Presentation Slides
- Speaker Notes
- Backup Demo Screenshots
- References

## 16. Milestones

### Milestone 1 — Simulation Engine

- [ ] Simulation Engineの実装
- [ ] Fixed Probability Modelの実装
- [ ] Seeded PRNGの実装
- [ ] 統計処理の実装
- [ ] Unit Testsの実装

### Milestone 2 — Dashboard

- [ ] Dashboard Layoutの実装
- [ ] Web Workerの統合
- [ ] Canvas Rendererの実装
- [ ] Statisticsの表示
- [ ] Convergence Chartの実装
- [ ] パラメーター変更UIの実装
- [ ] シミュレーションの中断・再実行

### Milestone 3 — Advanced Models

- [ ] Beta Distribution Modelの実装
- [ ] 階層的サンプリングの実装
- [ ] Probability Distribution Chartの実装
- [ ] Model Comparisonの実装
- [ ] Sensitivity Analysisの実装

本MilestoneはP1とし、発表までの実装を必須としない。

### Milestone 4 — Presentation

- [ ] 引用元の一次情報確認
- [ ] Narrativeの確定
- [ ] スライドの作成
- [ ] Presentation Modeの実装
- [ ] デモ用プリセットの実装
- [ ] Speaker Notesの作成
- [ ] バックアップ用資料の作成
- [ ] 発表リハーサル

### Milestone 5 — Release

- [ ] READMEの作成
- [ ] LICENSEの追加
- [ ] CI/CDの設定
- [ ] Performance Benchmarkの実施
- [ ] Cloudflare Pagesへのデプロイ
- [ ] GitHubリポジトリの公開

## 17. Definition of Done

- [ ] P0の機能がすべて実装されている。
- [ ] 100万回のシミュレーションが動作する。
- [ ] 同一Seedで結果を再現できる。
- [ ] シミュレーションエンジンのテストが通過する。
- [ ] モデルの仮定と限界が明示されている。
- [ ] 入力確率とシミュレーション結果が明確に区別されている。
- [ ] 引用する研究者の発言を一次情報で確認している。
- [ ] 個人の見解と企業の公式見解を区別している。
- [ ] スライドが完成している。
- [ ] スライド枚数を理由とした情報の詰め込みがない。
- [ ] ライブデモを含めて5分以内に発表できる。
- [ ] オフライン環境でデモできる。
- [ ] バックアップ用のデモ資料が存在する。
- [ ] GitHubリポジトリが公開されている。

## 18. Success Criteria

聴衆が発表後に以下の点を理解していることを成功とする。

- p(doom)は確定した未来の発生確率ではない。
- シミュレーションは入力された仮定に依存する。
- 試行回数を増やすことと、予測の正しさを高めることは異なる。
- 数値の精密さはモデルの妥当性を保証しない。
- 不確実性が存在していても、安全性を向上させるためのエンジニアリングは可能である。

また、発表が単なるAI終末論やシミュレーターの紹介で終わらず、AI Safetyとエンジニアリングの限界および価値について考えるきっかけになることを目指す。

## 19. Open Questions

- シミュレーターおよびスライドを同一リポジトリで管理するか。
- スライド生成にMarp、Slidev、その他のツールのいずれを採用するか。
- Beta分布モデルを発表までに実装するか。
- シミュレーターの公開URLをどうするか。
- ライブデモと録画デモのどちらを主とするか。
- 引用する研究者の発言および一次情報をどう選定するか。
- Beta分布モデルで、1モデルあたりの試行回数とモデル数をいくつにするか。
- 「Uncertain Estimate」「Concentrated Estimate」プリセットの試行回数とSeedを、§6.1の既定値と同じにするか。
- FR-18（オフライン実行）を、キャッシュ（PWA）とローカル配布のどちらで実現するか。
- 乱数生成器にどのアルゴリズムを採用するか。

## 20. Project Philosophy

> A million possible futures.
>
> Only one reality.
>
> We can simulate uncertainty.
>
> We cannot eliminate it by computation alone.
>
> Humanity is not production-ready.
>
> And yet, we're already in production.
