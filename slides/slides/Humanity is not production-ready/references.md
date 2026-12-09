# references — Humanity is not production-ready

| | |
| --- | --- |
| 調査日 | 2026-12-09 |
| 更新 | 2026-12-09（`claims.md` の検証結果、Hubinger の原投稿、Anthropic の Risk Report を反映） |
| 対象 | PRD.md §12.2 Alert / §12.3 Investigation / §6 の数式 |
| 用途 | slide.md / article.md（公開されない作業メモ） |

## 先に結論

PRD の §12.2 は「Anthropic の関係者の発言」を引くと書いています。
最初の調査では、一次ソースまで届いたのは AI Impacts の調査だけでした。
その後の追加調査で、**Hubinger の原投稿と、Anthropic 自身の Risk Report（2026年8月）にも届きました。**

- X は直接取れませんが、Wayback の複製ページに投稿本文が残っていました。投稿の時刻もページ内のデータから読めます
- Risk Report は PDF で、本文を `pdftotext` で読みました
- Dario Amodei の数字は、まだ報道経由です。動画や書き起こしは見つかっていません

`PRD §12.2` は「必ず一次情報を確認する」「確認できない数値や発言を引用してはならない」と定めています。
この基準だと、スライドに載せられる発言は、下の表の ✅ が付いたものです。
⚠️ は「出どころ付き」なら載せられますが、PRD の基準に照らして載せるかどうかは判断が要ります。

追加調査で分かった、いちばん大きな点があります。
**個人の発言（Hubinger の「10年以内に 10% 超」）と、組織の公式文書（Risk Report の「リスクは Low」）は、矛盾していません。**
聞いている問いが違うからです。詳しくは「4」と「5」にあります。

## 確認した主張

| # | 主張 | 判定 | 根拠 |
| --- | --- | --- | --- |
| 1 | AI 研究者 2,778 人の調査で、極めて悪い結果（例: 人類絶滅）の確率の中央値は 5%（平均 9%） | ✅ 確認 | arXiv 2401.02843 を自分で読んだ |
| 2 | Dario Amodei（Anthropic CEO）が 2025-09-17 に「25% の確率で非常に悪くなる」と発言した | ⚠️ 報道のみ | Axios（Wayback 複製）。直接アクセスは 403 |
| 3 | Dario Amodei の p(doom) は 10〜25% | ⚠️ 二次の二次 | Axios 2025-06-16 が X 投稿を根拠にしている |
| 4 | Evan Hubinger（Anthropic Alignment Science リード）が「今後 10 年で 10% 超」と発言した | ✅ 確認 | X の原投稿（Wayback 複製の本文）。Fox / Axios とも一致 |
| 5 | Jan Leike の p(doom) は 10〜90% | ⬜ **使わない** | Wikipedia 系ミラーだけ。原典の Fast Company は未取得で、所属表記も怪しい |
| 6 | Geoffrey Hinton は 10〜20% | ⚠️ 報道のみ | Axios 2026-09-09 の一文のみ |
| 7 | **PRD の「Anthropic の研究者」という前提** | ❌ **一部違う** | Dario は CEO で、研究者ではない |
| 8 | Dario の 25% と Hubinger の 10% は同じ種類の数字 | ❌ **同一視できない** | 期間も定義も違う。下に詳細 |
| 9 | 標準誤差 SE = √(p(1-p)/N) で収束する | ✅ 実測 | 下の「計測」 |
| 10 | Beta(α, β) の集中度 κ で不確実性が変わる | ✅ 実測 | 下の「計測」 |
| 11 | Anthropic の公式文書は、現行モデルのリスクを「Low」と評価している | ✅ 確認 | Risk Report: August 2026（PDF）を自分で読んだ |
| 12 | Hubinger の 10% 超と、Risk Report の Low は矛盾する | ❌ **矛盾しない** | 問いが違う（超知能の将来 / 現行モデルの 3 つの脅威モデル） |
| 13 | mulberry32 は偏りのない乱数生成器として使える | ❌ **偏りを観測** | `claims.md` C5。2 つの Seed 範囲で再現 |

---

## 1. AI Impacts の専門家調査

**判定: 確認。ここが今回いちばん強い一次ソースです。**

- [Thousands of AI Authors on the Future of AI（arXiv:2401.02843）](https://arxiv.org/abs/2401.02843) — 一次
  - 著者は Grace, Stewart, Sandkühler ほか
  - PDF を取って `pdftotext` で本文を確認しました

> The median prediction for extremely bad outcomes, such as human extinction, was 5% (mean 9%). Over a third of participants (38%) put at least a 10% chance on extremely bad outcomes.

> On the very pessimistic end, one in ten participants put at least a 25% chance on outcomes in the range of human extinction

- 人類絶滅に関する別の聞き方の 2 問でも、中央値は 5%（IQR 19% 前後）でした
- 設問ごとに表現が違います。「extremely bad (e.g. human extinction)」と「extinction or similarly permanent and severe disempowerment」は別の問いです

### 記事に使える切り口

- 同じ調査の中で、中央値 5%、平均 9%、上位 1 割が 25% 以上と、**分布そのものが広い**。PRD の Beta 分布モデルの動機にそのまま使えます
- 「5% という数字は 1 つの値ではなく、2,778 人の回答分布の中央」と言うと、p(doom) が主観の集計だと伝わります

---

## 2. Dario Amodei — Axios AI+ DC Summit（2025-09-17）

**判定: 報道のみ。Axios 本体は 403 で読めず、Wayback の複製を読みました。**

- [Amodei on AI: "There's a 25% chance that things go really, really badly"](https://www.axios.com/2025/09/17/anthropic-dario-amodei-p-doom-25-percent)（Megan Morrone）
  - 取得: <http://web.archive.org/web/20261205194910/https://www.axios.com/2025/09/17/anthropic-dario-amodei-p-doom-25-percent>

> There's a 25% chance that the future of AI will go "really, really badly," Anthropic CEO Dario Amodei said at the Axios AI+ DC Summit on Wednesday.

> "I really hate that term," Amodei told Axios co-founder and CEO Jim VandeHei when asked about his (p)doom number.

> Amodei also said there's a "75% chance that things go really, really well."

**スライドに書くときの注意**

- 引用符の中は "really, really badly" と "I really hate that term" と "75% chance that things go really, really well" だけです
- 「25% chance」は **Axios の地の文**です。Dario の発言の逐語ではありません。逐語引用は動画か書き起こしで確認するまで保留
- 「人類を滅ぼす確率」という定義は Axios の説明（"specifically that it destroys humanity"）で、Dario 本人が定義した言葉ではありません
- 対象期間は記事にありません
- イベントでの CEO の発言で、会社の公式見解として公表された数字とは確認できません

### 探したが取れなかったもの

- 当日の動画、書き起こし（Axios のイベントページ）
- Anthropic 公式サイトでの 25% への言及

### 記事に使える切り口

- 本人が「その用語は大嫌い」と言ったうえで出した数字です。**p(doom) という言葉自体への本人の留保**が、PRD の主題と噛み合います

---

## 3. Dario Amodei の「10〜25%」

**判定: 二次の二次。単独では引かない。**

- [Behind the Curtain: What if they're right?](https://www.axios.com/2025/06/16/ai-doom-risk-anthropic-openai-google)（Jim VandeHei / Mike Allen、2025-06-16）
  - 取得: <http://web.archive.org/web/20261116113931/https://www.axios.com/2025/06/16/ai-doom-risk-anthropic-openai-google>
  - 「Amodei is on the record pegging p(doom) in the same neighborhood as Musk's: 10-25%」と書いています
  - この文のリンク先は X の第三者投稿 <https://x.com/liron/status/1710520914444718459> と Lex Fridman のページで、**Dario 本人の一次発言ではありません**
- 検索では、2023-10 の Logan Bartlett Show での発言とする二次記事（USA Herald）がありました。エピソード本体も書き起こしも未取得です

→ Axios 自身が 2025-09 の記事で「25% を過去にも言っている」と書いているので、数字の幅は 10〜25% と 25% の 2 通りが流通しています。**どちらも原典未確認**です。

---

## 4. Evan Hubinger — Jacob Coxon の辞職スレッドへの返信（2026-09）

**判定: 確認。原投稿の本文まで届きました。**

- [Evan Hubinger（@EvanHub）の投稿](https://x.com/EvanHub/status/2097497037956891126) — 一次
  - X は直接取れません。Wayback の複製（2026-11-30 時点）: <http://web.archive.org/web/20261130220243/https://x.com/EvanHub/status/2097497037956891126>
  - ページの `og:description` に本文がそのまま入っていました

> Jacob is correct here—we really do earnestly believe AI could kill all humans! I personally think it is >10% within the next decade. I believe Anthropic is trying its best, but we do not yet have a plan to solve alignment for superintelligence and are not clearly on track to.

同じページの本文に、続きの投稿も入っていました。

> To be clear, as we say in our latest Risk Report (https://t.co/9PDj8Uvoty), I think the risk from present models is low. What I am worried about is superintelligence arising from recursive self-improvement, as we have said is happening faster than we thought

- 報道（[Fox Business](https://www.foxbusiness.com/technology/anthropic-researcher-says-ai-has-over-10-chance-kill-all-humans-within-next-decade.amp)、[Axios 2026-09-09](https://axios.com/2026/09/09/anthropic-ai-human-extinction-pdoom-safety-risks)）の引用と、文面は一致しました
- 続きの投稿にある `t.co` のリンクは、Anthropic の X 投稿（`x.com/AnthropicAI/status/2088324824863236248`）に飛びます。**Risk Report の本体は、Wayback 複製のページ内にあった <https://www.anthropic.com/aug-2026-risk-report> です**（次の「5」）

PRD §12.2 の 8 項目に当てると、次のとおりです。

| 項目 | 現状 |
| --- | --- |
| 発言者 | Evan Hubinger |
| 発言日時 | ページ内の `created_at_ms` は 2026-09-09 01:27 UTC（米東部では 9 月 8 日の火曜夜）。複数の時刻が混ざっていて、どれがこの投稿かは**推定** |
| 所属・役職 | Anthropic、Alignment Science チームのリード（Fox / Axios）。**投稿のページには肩書きがない** |
| 発言の原文 | 上の引用（原投稿の本文） |
| リスクの定義 | "kill all humans"（人類全滅）。懸念の中心は、再帰的自己改善から生じる超知能。現行モデルのリスクは低いと本人が補足 |
| 対象期間 | "within the next decade" |
| 情報源 | X の原投稿（Wayback 複製）。報道で裏づけ |
| 個人か公式か | "I personally think" と本人が個人の見解と明示 |

### 食い違っていた点

- Coxon の辞職スレッドの日付: Fox は「日曜」、他の報道は「火曜」としています。X の時刻はどちらとも決められませんでした。**スライドに日付を書くなら、Hubinger の投稿の日付だけにします**
- Hubinger の肩書き: 1 つの報道は「AI Alignment Stress-Testing チームのマネージャー」としています。Fox と Axios の「Alignment Science のリード」を採りますが、**公式のプロフィールでは未確認**です

### 注意

- 文脈は、同日に辞職した元研究者 Jacob Coxon（Anthropic / OpenAI 出身）のスレッドへの返信です。Coxon の主張（「両社とも責任ある行動をしていない」）と混ぜません
- Hubinger は同じ投稿で "Anthropic is trying its best" とも書いています。**危険の強調だけを切り出すと、PRD の Non-Goals（恐怖を煽らない）に反します**

### 記事に使える切り口

- Dario の 25%（期間なし）と Hubinger の 10% 超（10 年以内）は、**そのまま並べると比較になりません**。「定義が違う数字を同じ表に並べない」を、UFW の `horizon` がメタデータで、確率を勝手に変えない設計の理由として使えます
- 10 年で 10% を年率にすると約 1.05% です（`claims.md` S4）。ただし等しい年率が独立に続く仮定の算術で、Hubinger の発言ではありません

---

## 5. Anthropic の Risk Report（2026年8月）と「When AI builds itself」

**判定: 確認。組織の公式文書です。個人の発言と並べて使えます。**

- [Risk Report: August 2026](https://www.anthropic.com/aug-2026-risk-report) — 一次（PDF。`curl` で取り、`pdftotext` で本文化。約 7,600 行）
  - 発行日の正確な日付は PDF の本文から拾えていません。表題は「Risk Report: August 2026」です
  - 対象は Claude Mythos 5 と "Model 2" です

脅威モデルごとの「Overall risk assessment」（要約表）を引きます。

> Low (an increase from our previous assessment of "very low," in light of general increased uncertainty around recent incident disclosures related to model behavior in cybersecurity evaluations).

（脅威モデル 1: 重大な場面での不整合。Table 1.2.A）

> Low. We do not believe our models meet either RSP criterion for this threat model. However, we are less confident in this assessment than we were in prior risk reports, since our most concrete task-based evaluations have "saturated"—i.e., no longer capture increases in models' capabilities—and because we are seeing early signs of acceleration.

（脅威モデル 2: 自動化された研究開発。Table 1.2.B）

- 化学・生物兵器も "Low, but higher than our previous estimate" です（Table 1.2.C）
- **これは確率の数字ではなく、「脅威モデル × 対象モデル × 対象期間」に対する定性的な区分**です。p(doom) とは別のものです

- [When AI builds itself](https://www.anthropic.com/institute/recursive-self-improvement) — 一次（HTML を `curl` で取得）

> We are not there yet, and recursive self-improvement is not inevitable. But it could come sooner than most institutions are prepared for.

> today, Anthropic engineers on average ship 8x as much code per quarter as they did from 2021-2025.

### 4 と 5 は矛盾しない

| | Hubinger（4） | Risk Report（5） |
| --- | --- | --- |
| 種類 | 個人の見解（"I personally think"） | 組織の公式文書 |
| 対象 | 超知能が生じた世界（再帰的自己改善） | 現行の 2 モデルと 3 つの脅威モデル |
| 表現 | ">10% within the next decade"（人類全滅） | "Low"（定性的な区分） |
| 期間 | 10 年 | 報告書の対象期間 |

Hubinger 自身が「現行モデルのリスクは低い」と書き、Risk Report を参照しています。
**数字の食い違いに見えるものは、聞いている問いの食い違いです。** これを 1 枚にすると、PRD §12.2 の「異なる定義のリスク推定を同一視しない」を実演できます。

### 記事に使える切り口

- 「公式は Low、個人は 10 年で 10% 超」と並べて見せ、**どちらも同じ人たちが同じ時期に言っている**と書く。p(doom) が 1 つの値ではないことが伝わります
- Risk Report 自身が「評価に自信がなくなっている（ベンチマークが飽和した）」と書いています。UFW の「数字の精密さはモデルの妥当性を保証しない」と同じ構図です

---

## 6. Jan Leike の「10〜90%」

**判定: 使わない。**

- Wikipedia 系ミラー（reference.org など）が 2023-07-12 付けで 10〜90% と掲載しています。出典は Fast Company の記事（Clint Railey、"P(doom) is AI's latest apocalypse metric"）とされています
- 記事本体は取得できていません
- ミラーは Leike を「Anthropic の研究者」と書いていますが、2023-07 時点の所属とは合いません。私の記憶では Anthropic 参加は 2024 年です。**未確認ですが、所属の書き方が信頼できません**

→ PRD §12.2 の「確認できない数値は引用しない」に従い、落とします。

---

## 7. Geoffrey Hinton の「10〜20%」

**判定: 報道のみ。**

- Axios 2026-09-09 に「the Nobel-winning "godfather of AI," has estimated a 10%–20% chance that AI causes human extinction」とあります。一次（本人の発言）は未取得です
- Anthropic の研究者ではないので、§12.2 の対象外です。比較表に使うなら別枠にします

---

## 計測（自分で取った一次ソース）

PRD §6 の数式と設計が、書いてある通りに動くかを `sandbox/` で測りました。
コード、対照、独立再現の詳細は `claims.md` の「結果」にあります。ここでは記事に使える数字だけを残します。

```sh
cd sandbox && bun run verify        # 全シナリオ。約 5〜8 分
cd sandbox && bun run verify C4     # claims.md の ID で絞る
```

環境: Bun 1.4.3 / Apple M4 / macOS。計測日 2026-12-09。
乱数生成器は `mulberry32` と `xoshiro128**` の 2 種類で、片方の癖を結論にしていません。

### 収束（固定確率モデル、p = 0.1）

標準誤差 SE = √(p(1−p)/N) は、2,000 個の Seed で測った p̂ の標準偏差と 0.96〜1.03 倍で一致しました（Seed の範囲をずらした再現では 0.99〜1.01 倍）。

| N | 理論 SE（p = 0.1） |
| ---: | ---: |
| 1,000 | 0.00949 |
| 10,000 | 0.00300 |
| 100,000 | 0.00095 |
| 1,000,000 | 0.00030 |

- N が 10 倍になるごとに、SE はおよそ 1/√10 になります
- **p̂ は入力した 0.1 に収束しているだけ**で、現実の確率が 0.1 である根拠にはなりません

### 計算の精度と予測の妥当性（C9）

現実の確率を 0.25、シミュレーターへの入力を 0.10 としたとき、p̂ の 95% 区間が現実を含む割合です。

| N | 区間が現実を含む割合 | 対照（入力＝現実） |
| ---: | ---: | ---: |
| 10 | 0.646 | 0.926 |
| 100 | 0.009 | 0.949 |
| 1,000 以上 | 0 | 0.93〜0.96 |

- N=10 では 6 割以上が「問題なし」に見えます。**試行が少ないと、誤った仮定は隠れます**
- N を増やすと区間は細くなり、現実からは離れます。構造上そうなるので、新しい発見ではなく、PRD の主張の定量化です

### Beta 分布（平均 0.1）

| κ | α | β | 標準偏差（実測 / 理論） | 90% 区間 |
| ---: | ---: | ---: | ---: | ---: |
| 20 | 2 | 18 | 0.0653 / 0.0655 | 0.019〜0.226 |
| 50 | 5 | 45 | 0.0420 / 0.0420 | 0.041〜0.177 |
| 200 | 20 | 180 | 0.0211 / 0.0212 | 0.068〜0.137 |

- 平均が同じ 0.1 でも、κ=20 と κ=200 では区間の幅が約 3 倍違います
- **試行ごとに p を引き直す方式だと、κ が結果から消えます**。p̂ の標準偏差は κ=20 でも 200 でも約 0.0030（固定確率の SE と同じ）で、階層方式の κ=20（0.066）と約 22 倍違います

### 乱数生成器（C5・C10）

- Seed 42・N=100万でも、`mulberry32` は p̂=0.100458、`xoshiro128**` は 0.10022 と、**実装が違えば結果も違います**。「Seed 42 だと X%」を実装をまたいで言うことはできません
- `mulberry32` は、1,000 Seed の平均が理論より +6.3 SE（再現では +8.8 SE）高く出ました。`xoshiro128**` には出ていません。原因は調べていません

### 100 万回の所要時間（C11）

Bun のメインスレッドで 9〜164 ms でした（2 回の実行で最大 2.5 倍ぶれました）。ブラウザの Web Worker、描画、集計は**未測定**です。PRD §10 の「1 秒以内」が満たせるとは、まだ言えません。

### 記事に使える切り口

- 「100 万回回すと SE は 0.0003 まで下がる。それでも入力の 10% が正しいかどうかは、1 ミリも動かない」
- 「平均が同じ 10% でも、不確実性の仮定（κ）で 90% 区間が 3 倍違う。**数字の精密さは、仮定の確かさを教えない**」
- 乱数生成器の偏りは、「Seed 1 つで見ると気づかない。多数の Seed の平均で初めて見えた」という実話として使えます（原因は断定しない）

---

## 未確認・積み残し

- [ ] Dario の 2025-09-17 の発言の動画・書き起こし。「25%」の逐語と、定義・期間への言及の有無
- [ ] Dario の 2023 年の「10〜25%」の原典（Logan Bartlett Show と推定。エピソード本体は未取得）。Axios が根拠にした X 投稿（`x.com/liron/status/1710520914444718459`）は、Wayback の複製に本文が残っていませんでした
- [ ] Hubinger の公式な肩書き（Alignment Science のリードか、Stress-Testing のマネージャーか）
- [ ] Risk Report の発行日と、要約表以外の章（Hubinger の「現行モデルのリスクは低い」と、どの結論が対応するか）
- [ ] Fast Company 2023-07-12 の記事本体（Leike の件。落とすなら不要）
- [ ] arXiv 論文の設問文の正確な訳（「極めて悪い」の選択肢文言をスライドに載せる場合）
- [ ] Anthropic の公式見解として、p(doom) のような確率を出している文書があるか（今回の Risk Report は定性的な区分のみ）
- [ ] ブラウザの Web Worker での 100 万回の所要時間（発表端末で）

## 探したが取れなかったもの

- Axios 2 本の本体は、直接アクセスだと 403 でした。Wayback の複製で本文を読めましたが、複製の日付（2026-12-05 / 2026-11-16）は記事の公開日より後です。**公開後に書き換わっていないかは確認できていません**
- X の投稿は直接取れません。Wayback の複製で、Hubinger の投稿は本文を読めました。Axios が貼っていた liron の投稿と Paul Christiano の投稿は、本文を拾えていません
- 当日の動画・書き起こし（Axios AI+ DC Summit）は検索では見つかりませんでした
- Fast Company（2023-07-12）の URL は、Wayback に記録がありませんでした

## PRD への反映

`claims.md` の検証結果と合わせて、PRD.md を直しました（変更の一覧は `claims.md` 末尾の「PRD への反映」）。このうち出典に関わるものは次のとおりです。

- §12.2 の「Anthropic の研究者」を「Anthropic の関係者」に直し、肩書きは一次情報どおりに書くと明記しました
- §12.2 の 8 項目は、Hubinger の件なら全部埋まります。**Dario の件は、逐語が取れるまで埋まりません**

## 次の一手（私の提案）

1. §12.2 の Alert は、**Hubinger の投稿と Risk Report の対**で組む。個人の見解と組織の文書が、同じ時期に違う問いに答えていることを見せられます。Dario の 25% は、動画か書き起こしが取れるまで補助的に使います
2. 「AI Impacts の分布（中央値 5%、平均 9%、上位 1 割が 25% 以上）」を Investigation に置き、p(doom) が 1 つの値ではないことを見せる
3. 残りの未確認（Dario の動画、Hubinger の肩書き、Risk Report の発行日）は、ブラウザで開ける人が確かめる
