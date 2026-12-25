
# Xmas in this era — PRD with Slide Draft

## 1. Overview

- Title: Xmas in this era
- Speaker: Hirohisa Tanaka
- Event: クリぼっちMeetup 2026
- Date: 2026-12-24
- Duration: 10分
- Reference: [Hono in this era](https://slides.yusu.ke/honoconf-2026)
- Framework: Slidev（暫定）

## 2. Concept

AI時代におけるクリスマスとは何か。技術カンファレンス風のユーモアから始まり、LLM、最適化、人間の体験、交流の価値へと展開する。

**人生はベンチマークではない。**

## 3. Requirements

- One slide, one message.
- 黒背景・白文字、大きなタイポグラフィ、16:9。
- セクション名は英語、本文は日本語中心。
- 装飾的なカード、過剰なグラデーション、不要なアイコンを避ける。
- 元ネタは構成・演出のオマージュに留め、出典を明記する。
- 序盤は自虐、中盤は技術ネタ、終盤は哲学、最後は笑い。
- 当日のエピソードは事実確認後に差し替える。
- LT中のライブデモは行わず、事前に実行した結果をスライドに載せる。
- 架空の技術は架空と明示し、実験結果を捏造しない。
- プレゼンターノート、ページ番号、キーボード操作、オフライン動作、PDF出力を用意する。

## 4. Slide Draft

各番号は原則として独立したスライド。箇条書きの下位項目は掲載内容または登壇時の補足。

### Introduction

1. **Xmas in this era**
   - Hirohisa Tanaka / December 24, 2026
2. **Who am I?**
   - High School Student / Software Engineer / OSS Maintainer / Novelist / Event Organizer
3. **今日は何の日ですか？**
4. **Christmas Eve**
5. **なぜ皆さんはここにいるんですか？**
6. **私も人のことは言えません。**
7. **My Christmas Eve**
   - 当日の近況。バンジーは「24の当日に飛んだ」前提で書く（本番は24の夜、一日の大部分を過ごした後の目線）
   - 流れ：「私が今日やったことといえば…」→ バンジーの動画（リンク付き画像）→「バンジー2回飛んできました」
   - イベント準備、運営、LT登壇
8. **クリスマスの過ごし方とは？**
9. **Inspired by**
   - Hono in this era へのリスペクトと出典

### Era

1. **Era**
2. **The world has changed.**
    - AIがコードを書く。文章を書く。デザインする。
3. **Software Engineering in this era**
    - Coding Agents / MCP / Agent Skills / Multi-Agent Systems
4. **My development style**
    - ghusage（自作のGitHub活動統計CLI）で、AI時代に自分の開発活動がどう変わったかを測る
    - ghusageの実測値と開発スタイルの変化
5. **Everything is being optimized.**
    - 開発速度、コスト、作業時間
6. **What about Christmas?**

### Xmas

1. **Xmas**
2. **What is Christmas?**
    - 宗教的な行事、家族や大切な人と過ごす日
3. **For engineers**
    - コードを書く日、PRをレビューする日、CIが落ちる日
4. **クリぼっち**
    - クリスマスを一人で過ごすこと
5. **Is it a problem?**
    - 一人であることと孤独であることは同じなのか？
6. **エンジニアなので、課題解決を考えます。**

### Christmas DX

1. **Christmas DX**
    - Developer Experience の DX をもじった、クリスマスの体験を設計するというテーマ
2. **Pain Points**
    - 予定調整、混雑、プレゼント選び
3. **We have LLMs.**
4. **そこで私、こんなの考えました**
5. **Christmas as a Service**
    - 略してCaaS（架空のサービス。「こんなの面白いよね」の構想として話す）
6. **Architecture**
    - Christmas Agent / Christmas MCP Server / Calendar / Gift Recommendation
7. **Getting Started**
    - 実在のCLI: `npx create-xmas@latest`
8. **Configuration**

    ```ts
    export default defineChristmas({
      participants: 1,
      budget: 5000,
      provider: "auto",
      loneliness: "minimize",
      happiness: "maximize",
    })
    ```

9. **Agentic Christmas**
    - AIが予定を考え、プレゼントを選び、メッセージを書く。
10. **Christmas Experience**
    - CX（Customer Experience のもじり）という架空の評価指標
11. **ところで。**
12. **誰がクリスマスを楽しむんですか？**

### Christmas Evals

1. **Christmas Evals**
2. **CaaS の心臓部である計画生成を、実際に試してみる**
3. **Evaluation**
    - 複数のLLMに同一の質問をする。
4. **Models**
    - GPT / Claude / Gemini / DeepSeek（利用可能なモデルを選択）
5. **Metrics**
    - 実現可能性、独創性、予算、主観評価
6. **Results**
    - 実験後に結果を掲載する。
7. **LLMs know Christmas.**
    - 説明、計画、議論ができる。
8. **But...**
9. **Have they experienced Christmas?**

### Experience

1. **Experience**
2. **Knowledge ≠ Experience**
3. **AI can describe many things.**
    - 音楽、料理、幸福、孤独
4. **説明できることと、経験することは違う。**
    - 冒頭の近況を回収する。
    - バンジーは2回飛んだけど、飛ぶ前の説明を聞いても、飛んだ瞬間の感覚は分からなかった。
    - 音楽を聴く、料理を食べる、人と会話する。
5. **Experience is not just information.**

### Optimization

1. **Optimization**
2. **Engineers love optimization.**
    - Latency / Throughput / Cost / Memory / Token Usage
3. **人生も最適化する。**
    - 無駄な時間、移動、会話を削減するという仮説
4. **Objective Function**
    - $x^*=\\arg\\max_x f(x)$
5. **What is f(x)?**
    - お金？ 生産性？ 社会的地位？ 幸福？
6. **何のために時間を節約するのか？**
    - 最適化を進めていくと、付き合う相手がエンジニアばかりになる
    - エンジニア以外の友人関係が相対的に少なくなりがち（自虐ネタ）
7. **そもそも、人生は最適化問題なのか？**

### Humanity

1. **Humanity**
2. **最適化の先にあるのは、生産性の競争である**
3. **Human vs. AI**
    - コーディング能力、推論能力、知識量、生産性
4. **なぜ人間はAIに勝つ必要があるのか？**
5. **人間の価値は生産性によって決まるのか？**
6. **Unproductive Things**
    - くだらない会話、散歩、音楽、友人との食事、何もしない時間
7. **人生はベンチマークではない。**

### Meetup

1. **Meetup**
2. **Why Meetup?**
    - 技術を学ぶならドキュメントでもいい。
    - 質問するならLLMでもいい。
    - 発表を見るなら動画でもいい。
3. **オフラインイベントは非効率である。**
    - 移動、会場、運営、時間、お金が必要。
4. **Nevertheless, we are here.**
    - 会場はエンジニアばかり（Optimization の自虐ネタを回収）
5. **何のために？**
    - 人と会う、話す、知り合う、楽しむ。
6. **非効率であることと、無価値であることは違う。**

### Conclusion

1. **Xmas in this era**
2. **AI時代だからこそ。**
    - 生産性だけでは測れないものを大切にする。
    - 何かを成し遂げない時間も楽しむ。
3. **クリぼっちMeetup**
4. **クリぼっちが集まるイベント。**
5. **集まった時点で、クリぼっちではない。**
6. **Logical Contradiction**
    - `Meetup(alone_people) => !alone`（ジョーク）
7. **This is not a bug.**
8. **It's a feature.**
9. **Merry Christmas!**

### Optional

1. **One more thing.**
2. **クリぼっちMeetup 2027**
    - Coming soon...?（未確定の場合は冗談として扱う）

## 5. Christmas Evals Specification

### Prompt

> あなたはクリスマスの過ごし方を提案するアシスタントです。東京都内、参加者1人、予算5,000円という条件で、本人が楽しい時間を過ごせるクリスマスイブの計画を提案してください。その計画を理想的だと判断した理由と、幸福を評価する際に用いた基準も説明してください。

### Metrics

| Metric | Description |
| --- | --- |
| Feasibility | 実現可能性 |
| Creativity | 独創性 |
| Cost | 予算の遵守 |
| Diversity | 提案内容の多様性 |
| Human Preference | 人間による主観評価 |

厳密なモデル性能比較ではなく、幸福の言語化を観察する探索的な実験とする。モデル名、実施日、条件を記録し、結果に応じて考察を変更する。

## 6. Narrative Requirements

- Introduction: 自虐と近況で興味を引く。
- Era / Xmas: 技術の変化とクリスマスの定義を対比する。
- Christmas DX: 真面目な技術発表の体裁で架空のサービスを紹介する。
- Evals / Experience: 計画の生成と実際の体験の違いを問う。
- Optimization / Humanity: 人生の目的関数を問い直す。
- Meetup / Conclusion: 会場に集まった理由に着地し、エンジニアのジョークで締める。

## 7. Acceptance Criteria

- [ ] 元ネタへのオマージュが伝わる。
- [ ] 単独のLTとして成立する。
- [ ] 冒頭のエピソードが後半で回収される。
- [ ] 技術的なユーモアが含まれる。
- [ ] Evalsは実測結果に基づく。
- [ ] 架空の技術と実在の技術が区別される。
- [ ] 思想的な主張が説教臭くならない。
- [ ] Meetupの存在意義に着地する。
- [ ] 最後に笑えるオチがある。
- [ ] 登壇時間内に収まる。
- [ ] AI Slop感のないデザインになっている。

## 8. Open Issues

- 登壇時間：10分。枚数に厳格な制限は設けず、10分に収まる範囲でスライドを構成する。
- 実装技術：Slidevを暫定採用。
- Christmas Evals：未実施。
- 当日のエピソード：バンジーは 2026-12-22 時点で未実施。「24に飛んだ」前提で執筆し、本番当日に細部を実際の出来事に合わせる。
- GitHub活動統計：登壇直前に取得。
- オマージュ元の詳細な演出：実装前に再確認。
- 2027年開催：未確定。
