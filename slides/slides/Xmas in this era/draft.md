# Xmas in this era

## 概要

これはタイトル通りの記事を書くためのドラフトです。
あくまで記事を書くための情報をまとめただけのものです。
これを読み込んだあなたは、ZennやQiitaに投稿するために作者目線となって記事を作成してください。
記事は`article-creater`スキルを使って同フォルダのarticle.mdに、スライド（同フォルダのslide.md）は`yusukebe-creater`スキルで ippon 形式として作成してください。
また、作成する順番としてはslide -> articleでお願いします。
イメージとしては、articleはLTの内容を拡張して書く記事って感じです。
それぞれのセクションごとの文章量を増やし、もしそのネタが技術的側面を持っているのならLT以上に技術要素を追加したり（そのためにセクションを追加したりもする）して欲しいです。

- イベント：クリぼっちMeetup 2026（2026-12-24）
- 登壇時間：10分。枚数に厳格な制限は設けないが、10分に収まる範囲で構成する
- 元ネタ：Hono in this era — https://slides.yusu.ke/honoconf-2026
  - 構成と演出のオマージュに留め、出典を明記する
- 前提：PRD.md の Slide Draft を 10分向けに絞ったもの
- 未確定のもの
  - Christmas Evals の結果（未実施。実施後に実測値へ差し替える）
  - 冒頭の当日の近況：バンジーは 2026-12-22 時点で未実施。「24に飛んだ」前提で書いており、本番当日に細部を実際の出来事に合わせる
  - GitHub 活動統計（登壇直前に取得）
- 架空なのは CaaS というサービス全体と CX 指標。「こんなの面白いよね」の構想として話す
- `create-xmas`、`defineChristmas`、Christmas Agent、Christmas MCP Server、Calendar、Gift Recommendation は実際に作って動かす（実装仕様は `sandbox/spec.md`）
- 実験結果を捏造しない

## LTスライドを作るに当たって

`yusukebe-creater`スキルを使って、slide.md を作成してください。
適度に画像を挿入したり、コードを挿入したりして、見やすいスライドを作ってください。
基本的に yusukebe-creater をベースにしつつも、アイテムの中心寄せ・フォントサイズの変更（真ん中にポンと小さいアイテムがあるのを避ける）などを行う。
また、他のプロジェクトから画像を持ってくるのもOKです。
https://qiita.com/shimagaji/items/8acd9b94dfe56fefc0dc
この記事の内容を参考にし、対策してください。

- 見た目：黒背景・白文字、大きなタイポグラフィ、16:9
- セクション名は英語、本文は日本語中心
- 装飾的なカード、過剰なグラデーション、不要なアイコンは使わない
- 構成：序盤は自虐、中盤は技術ネタ、終盤は哲学、最後は笑い
- 10分なので、1枚1メッセージを守りつつ、冗長な説明スライドはまとめる
- プレゼンターノート、ページ番号、キーボード操作、オフライン動作、PDF出力を用意する

## 記事を書くに当たって

`article-creater`スキルを読んでから書いてください。骨格（エピグラフ → この記事の結論 → 採番した本文）と
frontmatterの決まり、一次ソースの当たり方がそこにまとまっています。
記事はスライドの各セクションごとを増量し、そして技術的側面を追加して書くことを意識してください。
また、記事の中では画像を使うことはできません。
mermaidなどで図を作ることはできます。
https://zenn.dev/meijin/articles/tech-article-output-recommend
これを参考に記事書いてください。

- 記事ではクリスマス DX の節に、LLM を使った計画生成の実装例や MCP の構成を技術要素として足す
- クリスマス Evals は実施後に実測値で書く。未実施のまま記事を出さない
- 説教臭くしない。「人生はベンチマークではない」を押し付けず、体験として語る

## 記事・スライド共通ドラフト

- タイトル
  - タイトル：Xmas in this era
  - 発表場所：クリぼっちMeetup 2026
  - 発表者：Hirohisa Tanaka
  - 日付：2026-12-24
  - 元ネタ：Hono in this era（https://slides.yusu.ke/honoconf-2026）へのリスペクトと出典
- Who am I?
  - High School Student / Software Engineer / OSS Maintainer / Novelist / Event Organizer
- 今日は何の日ですか？
  - Christmas Eve
- なぜ皆さんはここにいるんですか？
  - 私も人のことは言えません
- My Christmas Eve
  - 私が今日やったことといえば…
  - （バンジーの動画スライド）
    - リンク付き画像：`[![バンジーの動画](img/bungee.png)](<動画のURL>)`
    - 画面共有中にリンク先を開く
    - 24の当日に飛んだ前提（本番は24の夜、一日の大部分を過ごした後の目線）
    - 画像パスと動画 URL は未定（当日までに差し替え）
  - バンジー2回飛んできました
  - イベント準備、運営、そしてこのLT登壇
  - クリスマスの過ごし方とは？
- Inspired by
  - この発表は Hono in this era へのリスペクト
  - https://slides.yusu.ke/honoconf-2026
- Era
  - The world has changed.
    - AIがコードを書く。文章を書く。デザインする。
  - Software Engineering in this era
    - Coding Agents / MCP / Agent Skills / Multi-Agent Systems
  - My development style
    - ghusage（自作の GitHub 活動統計 CLI。コミット・PR・レビューを集計）で、AI 時代に自分の開発活動がどう変わったかを測る
    - before（2025-10-05 → 2025-12-19）：Commits 638 / PRs created 4 / PRs merged 4 / Reviews submitted 0 / Comments written 0 / Issues opened 2 / Active days 33
    - after（2026-10-05 → 2026-12-23）：Commits 5860 / PRs created 1110 / PRs merged 1004 / Reviews submitted 32 / Comments written 1074 / Issues opened 517 / Active days 77
  - Everything is being optimized.
    - 開発速度、コスト、作業時間
  - What about Christmas?
- Xmas
  - What is Christmas?
    - 宗教的な行事、家族や大切な人と過ごす日
  - For engineers
    - コードを書く日、PRをレビューする日、CIが落ちる日
  - クリぼっち
    - クリスマスを一人で過ごすこと
  - Is it a problem?
    - 一人であることと孤独であることは同じなのか？
  - エンジニアなので、課題解決を考えます。
- Christmas DX
  - Developer Experience の DX をもじった、クリスマスの体験を設計するというテーマ
  - Pain Points
    - 予定調整、混雑、プレゼント選び
  - We have LLMs.
  - そこで私、こんなの考えました
  - Christmas as a Service
    - 略して CaaS
    - 架空のサービス。「こんなの面白いよね」の構想として話す（実在のものとして紹介しない）
  - Architecture
    - Christmas Agent / Christmas MCP Server / Calendar / Gift Recommendation
  - Getting Started
    - 実在の CLI：`npx create-xmas@latest`
    - LT 中にライブデモはしない。事前に実行した結果をスライドに載せる（失敗して時間を失うのを避けるため）
  - Configuration
    ```ts
    export default defineChristmas({
      participants: 1,
      budget: 5000,
      provider: "auto",
      loneliness: "minimize",
      happiness: "maximize",
    })
    ```
  - Agentic Christmas
    - AIが予定を考え、プレゼントを選び、メッセージを書く。
  - Christmas Experience
    - CX（Customer Experience のもじり）という架空の評価指標
  - ところで。
  - 誰がクリスマスを楽しむんですか？
- Christmas Evals
  - CaaS の心臓部である計画生成を、実際に試してみる
  - Evaluation
    - 複数の LLM に同一の質問をする
  - Prompt
    - 「あなたはクリスマスの過ごし方を提案するアシスタントです。東京都内、参加者1人、予算5,000円という条件で、本人が楽しい時間を過ごせるクリスマスイブの計画を提案してください。その計画を理想的だと判断した理由と、幸福を評価する際に用いた基準も説明してください。」
  - Models
    - GPT / Claude / Gemini / DeepSeek（利用可能なモデルを選択）
  - Metrics
    - Feasibility（実現可能性）/ Creativity（独創性）/ Cost（予算の遵守）/ Diversity（提案内容の多様性）/ Human Preference（人間による主観評価）
    - 厳密なモデル性能比較ではなく、幸福の言語化を観察する探索的な実験
    - モデル名、実施日、条件を記録する
  - Results
    - 実験後に結果を掲載する（未実施）
  - LLMs know Christmas.
    - 説明、計画、議論ができる。
  - But...
  - Have they experienced Christmas?
- Experience
  - Knowledge ≠ Experience
  - AI can describe many things.
    - 音楽、料理、幸福、孤独
  - 説明できることと、経験することは違う。
    - 冒頭の近況を回収する
    - バンジーは2回飛んだけど、飛ぶ前の説明を聞いても、飛んだ瞬間の感覚は分からなかった
    - 音楽を聴く、料理を食べる、人と会話する
  - Experience is not just information.
- Optimization
  - Engineers love optimization.
    - Latency / Throughput / Cost / Memory / Token Usage
  - 人生も最適化する。
    - 無駄な時間、移動、会話を削減するという仮説
  - Objective Function
    - $x^* = \arg\max_x f(x)$
  - What is f(x)?
    - お金？ 生産性？ 社会的地位？ 幸福？
  - 何のために時間を節約するのか？
    - 最適化を進めていくと、付き合う相手がエンジニアばかりになる
    - エンジニア以外の友人関係が相対的に少なくなりがち
  - そもそも、人生は最適化問題なのか？
- Humanity
  - 最適化の先にあるのは、生産性の競争である
  - Human vs. AI
    - コーディング能力、推論能力、知識量、生産性
  - なぜ人間は AI に勝つ必要があるのか？
  - 人間の価値は生産性によって決まるのか？
  - Unproductive Things
    - くだらない会話、散歩、音楽、友人との食事、何もしない時間
  - 人生はベンチマークではない。
- Meetup
  - Why Meetup?
    - 技術を学ぶならドキュメントでもいい。
    - 質問するなら LLM でもいい。
    - 発表を見るなら動画でもいい。
  - オフラインイベントは非効率である。
    - 移動、会場、運営、時間、お金が必要。
  - Nevertheless, we are here.
    - 会場を見渡すと、エンジニアばかり（Optimization の自虐ネタを回収）
    - エンジニア以外の友人関係が減りがちなのに、それでもわざわざここに来た
  - 何のために？
    - 人と会う、話す、知り合う、楽しむ。
  - 非効率であることと、無価値であることは違う。
- Conclusion
  - AI 時代だからこそ。
    - 生産性だけでは測れないものを大切にする。
    - 何かを成し遂げない時間も楽しむ。
  - クリぼっち Meetup
    - クリぼっちが集まるイベント。
    - 集まった時点で、クリぼっちではない。
  - Logical Contradiction
    - `Meetup(alone_people) => !alone`（ジョーク）
  - This is not a bug.
  - It's a feature.
  - Merry Christmas!
- Optional（時間が余ったときだけ）
  - One more thing.
  - クリぼっち Meetup 2027
    - Coming soon...?（未確定なので冗談として扱う）
