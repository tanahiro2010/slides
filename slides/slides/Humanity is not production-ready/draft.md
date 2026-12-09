# Humanity is not production-ready

**このドラフトは、調査（`references.md`）と PRD の検証（`claims.md` / `sandbox/`）が終わった段階のもの。** `slide.md` と `article.md` は未着手。
数値は `claims.md` の結果から写した。**UFW（Unlimited Future Works）本体はまだ実装していない**ので、ライブデモの画面の数値は実装後に測って差し替える（§6 の ⬜）。

**経緯メモ:** 報告先のあるベンダー不具合は見つかっていない。公開前の確認は「検証前チェックリスト」にまとめた。
Dario Amodei の数字（25% / 10〜25%）は報道経由のまま。**動画か書き起こしが取れるまで、スライドでは補助扱い。**

## 一次ソース

更新日を必ず書く。どちらを先に疑うかの材料になる。

- Hubinger の投稿（2026-09-09 01:27 UTC 前後、Wayback 複製 2026-11-30）: https://x.com/EvanHub/status/2097497037956891126
  - 複製: http://web.archive.org/web/20261130220243/https://x.com/EvanHub/status/2097497037956891126
- Anthropic, Risk Report: August 2026（PDF、発行日は未確認）: https://www.anthropic.com/aug-2026-risk-report
- Anthropic, When AI builds itself（2026）: https://www.anthropic.com/institute/recursive-self-improvement
- AI Impacts, Thousands of AI Authors on the Future of AI（arXiv:2401.02843、v1 は 2024-01）: https://arxiv.org/abs/2401.02843
- Axios, Amodei on AI（2025-09-17）: https://www.axios.com/2025/09/17/anthropic-dario-amodei-p-doom-25-percent
  - 本体は 403。複製（2026-12-05）: http://web.archive.org/web/20261205194910/https://www.axios.com/2025/09/17/anthropic-dario-amodei-p-doom-25-percent
- Axios, Behind the Curtain: What if they're right?（2025-06-16）: https://www.axios.com/2025/06/16/ai-doom-risk-anthropic-openai-google
- Axios, AI's extinction debate breaks containment（2026-09-09）: https://axios.com/2026/09/09/anthropic-ai-human-extinction-pdoom-safety-risks
- Fox Business, Anthropic researcher says AI has over 10% chance to 'kill all humans'（2026-09）: https://www.foxbusiness.com/technology/anthropic-researcher-says-ai-has-over-10-chance-kill-all-humans-within-next-decade.amp
- 自分の検証: `claims.md`（2026-12-09）、`sandbox/`（Bun 1.4.3 / Apple M4）

## 表現のルール（slide でも守る）

- ❌「Anthropic の研究者が、人類滅亡の確率は 10% と言った」→ ⭕「Anthropic の Alignment Science のリードが、個人の見解として『10 年以内に 10% 超』と書いた」
  - **発言者・役職・個人か公式か・対象期間・定義**を必ず併記する（PRD §12.2 の 8 項目）
- Dario Amodei を「研究者」と呼ばない。**CEO**
- Dario の「25%」は Axios の地の文。**引用符で囲めるのは "really, really badly" と "I really hate that term" だけ**
- 期間も定義も違う数字を、同じ表や同じ軸に並べない（Dario の 25% と Hubinger の 10% 超は比較できない）
- Risk Report の「Low」は**確率ではなく定性的な区分**。p(doom) と同じ欄に置かない
- 「個人の見解」と「組織の公式文書」を混ぜない。ただし**矛盾でもない**（問いが違う）
- 恐怖を煽らない。Hubinger は "Anthropic is trying its best" とも書いている。危険の部分だけを切り出さない
- 「mulberry32 は偏っている」と断定しない → 「この構成で、2 つの Seed 範囲で +6〜9 SE の偏りが出た。原因は調べていない」
- 「UFW は未来を予測する」と言わない → **We simulate assumptions, not reality.**
- 精度と妥当性を書き分ける：Numerical Precision ≠ Predictive Accuracy
- 10% は「説明用の仮定」。実際のリスクではない（ラベルに必ず "ASSUMED" を付ける）
- 検証の過程（Axios が 403 だった、X が直接取れなかった）は slide / article に書かない。`references.md` に残す

## タイトルまわり

- 題名：Humanity is not production-ready.
- 一言（記事冒頭のエピグラフ）

  > A million possible futures. Only one reality.

  - 候補②：We simulate assumptions, not reality.
  - 📌 エピグラフは §5 の UFW のタグライン。結論は §8（山場）と §12
- 発表者：田中博悠 / tanahiro2010
- 自己紹介：（イベント登壇なら入れる。記事なら省く）
  - この題材との関わり：AI Safety の専門家ではなく、**ソフトウェアエンジニアとして「本番」の考え方を当てはめる側**

## つかみ

- 皆さん、本番環境にデプロイするとき、何を確認しますか
  - テストは通っているか
  - 監視はできているか
  - 障害が起きたとき、ロールバックできるか
- では、僕たちが今進めている AI の開発についてはどうでしょうか
- ……と調べ始めたら、「確率」という言葉の中身がバラバラだった
  - 同じ時期の同じ会社の人が、10 年で 10% 超と言い、公式文書は Low と書いている
  - どちらも正しい。**問いが違った**
- 問いかけ：「10% という数字を採用したとき、それはエンジニアにとって何を意味するのか」

## この発表のスタンス

- 実際の人類絶滅確率を算出する発表ではない
- 特定の企業や研究者の予測を、証明も否定もしない
- 具体的な破局の経路や手段は扱わない（モデル化しない）
- AI Safety の包括的な解説にもしない
- 「そういう発言がある」ではなく、**「自分で回したらこうなった」**を出す
- **自分のシミュレーターの限界を、自分で言う**（それが山場）
- 検証できなかったもの（Dario の動画、肩書きの公式確認）は「確認できていない」と書く

## 時間配分（LT 5 分・暫定）

| セクション | 内容 | 秒 | 対応する節 |
| --- | --- | ---: | --- |
| Alert | 問題提起 | 35 | §1〜§3 |
| Investigation | p(doom) の性質 | 35 | §4 |
| Unlimited Future Works | 紹介とライブデモ | 100 | §5〜§6 |
| Known Limitations | 限界と自己反論 | 50 | §8〜§9 |
| Production Readiness Review | エンジニアリング | 50 | §11 |
| Conclusion | タイトルへの回帰 | 30 | §12 |

- 足すとちょうど 300 秒（`claims.md` D1 ✅）
- §7 と §10 は**記事だけで増量する節**。LT では 1 枚か、落とす
- ナレーションの引用部分は 285 字で、1 秒 4〜6 字なら 48〜71 秒（仮定。`claims.md` D2 ⚠️）。**スライドの説明の発話は数えていない**ので、リハで測る

---

## 1. 本番に出す前に確認すること ―― 開幕

- タイトルを出す：Humanity is not production-ready.
- 問いかけ（§つかみのナレーションを短く）
  - テスト / 監視 / ロールバック
- 人類社会を「本番環境」に見立てる
  - ただし**厳密な対応ではなく、比喩**

  | ソフトウェア | AI Safety の比喩 |
  | --- | --- |
  | Production Environment | 人類社会 |
  | Deployment | AI の社会実装 |
  | CI / Testing | AI の安全性評価 |
  | Observability | AI の挙動の監視 |
  | Incident Management | リスクへの対応 |
  | Production Readiness Review | 社会実装前の安全性評価 |
  | Rollback | 不可逆な結果には使えない |
  | Staging Environment | 限定的な検証環境 |

- 発表全体を「Production Readiness Review」と「架空のインシデント調査レポート」として構成する

## 2. Alert ―― Anthropic の関係者は何と言ったか

- 2026-09、元研究者 Jacob Coxon の辞職スレッドに、Anthropic の Evan Hubinger が引用で返信した
  - Coxon の主張（「両社とも責任ある行動をしていない」）は**この発表では扱わない**。返信先として名前だけ出す
- Hubinger の投稿（原投稿の本文）

  > Jacob is correct here—we really do earnestly believe AI could kill all humans! I personally think it is >10% within the next decade. I believe Anthropic is trying its best, but we do not yet have a plan to solve alignment for superintelligence and are not clearly on track to.

  - ✅ X の原投稿（Wayback 複製のページ本文）で確認。Fox / Axios と一致（📋 `references.md` §4）
- スライドに必ず載せる 8 項目（PRD §12.2）

  | 項目 | 内容 |
  | --- | --- |
  | 発言者 | Evan Hubinger |
  | 発言日時 | 2026-09-09 01:27 UTC 前後（ページ内の時刻から**推定**） |
  | 所属・役職 | Anthropic、Alignment Science チームのリード（報道。公式プロフィールは未確認） |
  | 発言の原文 | 上の引用 |
  | リスクの定義 | "kill all humans"。懸念の中心は再帰的自己改善から生じる超知能 |
  | 対象期間 | "within the next decade" |
  | 情報源 | X の原投稿。Fox / Axios が報道 |
  | 個人か公式か | **個人の見解**（"I personally think"） |

- 📌 同じ投稿の続き
  - "To be clear, as we say in our latest Risk Report, I think the risk from present models is low."
  - 懸念は「現行モデル」ではなく、再帰的自己改善から生まれる超知能
- Dario Amodei（CEO）の 25%
  - Axios AI+ DC Summit（2025-09-17）。Axios の地の文：25% chance things go "really, really badly"
  - 本人の言葉（引用符内）："I really hate that term"、"75% chance that things go really, really well"
  - ⚠️ **スライドでは補助扱い。**「25%」は逐語ではない。定義と期間は記事にない

## 3. 同じ時期に、公式文書は何と書いたか

- Anthropic, Risk Report: August 2026（PDF、約 7,600 行）
  - 対象は Claude Mythos 5 と "Model 2"
- 脅威モデルごとの総合評価（要約表）

  | 脅威モデル | Overall risk assessment |
  | --- | --- |
  | 1. 重大な場面での不整合 | **Low**（前回の "very low" から引き上げ） |
  | 2. 自動化された研究開発 | **Low**（ただし「前より自信がない」。評価が "saturated" で、加速の兆候がある） |
  | 3. 化学・生物兵器 | **Low**（前回より高い） |

  - ✅ PDF 本文を自分で読んだ（📋 `references.md` §5）
- **これは確率ではない。** 「脅威モデル × 対象モデル × 対象期間」への定性的な区分
- 個人の見解と組織の文書は、矛盾していない

  | | Hubinger | Risk Report |
  | --- | --- | --- |
  | 種類 | 個人の見解 | 組織の公式文書 |
  | 対象 | 再帰的自己改善から生まれる超知能 | 現行の 2 モデルと 3 つの脅威モデル |
  | 表現 | >10%（人類全滅） | Low（定性的） |
  | 期間 | 10 年 | 報告書の対象期間 |

  - Hubinger 自身が「現行モデルのリスクは低い」と書き、Risk Report を参照している
- 📌 When AI builds itself：「We are not there yet, and recursive self-improvement is not inevitable. But it could come sooner than most institutions are prepared for.」
- 🔥 数字に見えるものが 2 つあったのに、**同じ軸に置けなかった**。これが次の節の入口

## 4. Investigation ―― p(doom) は何の数字か

- p(doom) とは：AI が人類の絶滅や不可逆な破局をもたらす確率の、**主観的な推定**
- 数字は研究者ごとに違う。なぜか
  - 定義が違う（絶滅か、「非常に悪い」か）
  - 期間が違う（10 年か、100 年か、書いていないか）
  - 前提が違う（どの技術の、どの経路を想定するか）
- 実測値として扱えない
  - 一度きりの出来事で、試行を繰り返して頻度を数えられない
- ✅ AI 研究者 2,778 人の調査（AI Impacts、arXiv:2401.02843、📋 `references.md` §1）

  | | 値 |
  | --- | ---: |
  | 「極めて悪い結果（例：人類絶滅）」の中央値 | 5% |
  | 同・平均 | 9% |
  | 10% 以上と答えた人の割合 | 38% |
  | 25% 以上と答えた人の割合（最も悲観的な 1 割） | 10% |

  - **1 つの数字ではなく、回答の分布**。中央値と平均が違う
- Dario 本人が "I really hate that term" と言っている（⚠️ 報道）
- 確率推定と確定的な予測は違う
- ……ところで、仮に 10% を採用したら、エンジニアにとってどういう意味か
  - 数字だけでは実感が湧かない
  - ということで、シミュレーターを作った

## 5. Unlimited Future Works ―― 仮定を可視化するエンジン

- 名前を出す：Unlimited Future Works（UFW）
- タグライン：A million possible futures. Only one reality.
- Description：An experimental reliability dashboard for humanity.
- 設計思想：**未来予測エンジンではなく、仮定された未来の可視化エンジン**
  - We simulate assumptions, not reality.
- 固定確率モデル：独立なベルヌーイ試行を N 回

  ```
  X_i ~ Bernoulli(p)
  p̂ = (1/N) Σ X_i
  SE = √(p(1−p)/N)
  ```

  - 0 = 事象が起きない、1 = 起きる。**経路や手段はモデル化しない**
  - 既定：p=0.1、期間 10 年、100 万回、Seed 42（すべて説明用の仮定）
- 紹介する技術（深追いしない）
  - Monte Carlo Method / Seeded PRNG / Web Workers / Canvas API / Probability Distribution / Sensitivity Analysis
- UI：Grafana のような監視ダッシュボード。ダーク、等幅、色だけに頼らない
  - 緑＝起きなかった、赤＝起きた、灰＝未計算
  - 100 万件は DOM にしない。Canvas に集約して描く（一部だけの表示なら、そう明示する）
- 📌 モックの「生存 90.02%」は、p=10%・N=100万で**普通に出る値**（z=0.67。`claims.md` C6 ✅）。実測ではなく設計用のサンプル

## 6. ライブデモ ―― 回して、見せる

- 手順（PRD §12.4）
  1. 固定確率モデルを選ぶ
  2. 仮定の確率を 10% にする
  3. 100 万回を実行する
  4. 未来のグリッドを見る
  5. 試行回数による収束を見る
  6. 入力確率を変えて、結果の変化を見る
  7. （実装済みなら）Beta 分布モデルに切り替える
  8. **平均が同じでも、仮定された不確実性が違う**ことを見せる
- 収束：N を増やすと SE は小さくなる（✅ 実測と理論が 0.96〜1.03 倍で一致。再現 0.99〜1.01 倍）

  | N | 理論 SE（p=0.1） |
  | ---: | ---: |
  | 10 | 0.0949 |
  | 100 | 0.0300 |
  | 1,000 | 0.00949 |
  | 10,000 | 0.00300 |
  | 100,000 | 0.00095 |
  | 1,000,000 | 0.00030 |

- Beta 分布（平均 0.1）：集中度 κ で不確実性が変わる（✅ 実測と理論が一致。📋 メモ③）

  | κ | α, β | 標準偏差 | 90% 区間 |
  | ---: | --- | ---: | --- |
  | 20 | 2, 18 | 0.065 | 0.019〜0.226 |
  | 50 | 5, 45 | 0.042 | 0.041〜0.177 |
  | 200 | 20, 180 | 0.021 | 0.068〜0.137 |

  - プリセット：Uncertain Estimate（κ=20）と Concentrated Estimate（κ=200）
- ⬜ **画面の数値は UFW 実装後に測って差し替える**
  - 5 分の中で 100 秒に収まるか、リハで測る
  - バックアップ：事前に取った結果とスクリーンショット（デモが動かない場合）
- 📌 ブラウザの Web Worker での所要時間は**未測定**。Bun のメインスレッドでは 100 万回が 9〜164 ms（`claims.md` C11 ⚠️）

## 7. 実装で踏んだもの（記事で増量）

- **同じ Seed でも、実装が違えば結果が違う**
  - Seed 42・N=100万・p=0.1：mulberry32 は p̂=0.100458、xoshiro128** は 0.10022（`claims.md` C10 ✅）
  - 「同一実装・同一設定・同一 Seed」の「同一実装」は、PRNG のアルゴリズムまで含む
- **進捗通知のためにチャンクごと再シードすると、結果が変わる**
  - 乱数列を 1 本で使い続ければ、チャンク幅 1 / 1,000 / 65,536 / 100万で結果のハッシュは同じ
  - 対照：チャンクごとに再シードする実装は、どれも基準と一致しなかった（C3 ✅ 条件付き）
  - Worker を複数に割る場合は未測定
- **試行ごとに p を引き直すと、κ が結果から消える**
  - 階層（モデルごとに p を 1 回引く）：p̂ の標準偏差は κ=20 で 0.066、κ=200 で 0.021
  - 試行ごとの引き直し：どちらも約 0.0030（固定確率の SE と同じ）
  - 約 22 倍の差（C8 ✅）。PRD が階層方式を選んだ理由
- **乱数生成器の偏りは、Seed 1 つでは見えなかった**
  - 1,000 Seed の p̂ の平均：mulberry32 は理論より +6.3 SE（再現 +8.8 SE）、xoshiro128** は −0.01 SE
  - 原因は調べていない。**多数 Seed の平均で偏りを見て、PRNG を選ぶ**（C5 ✅ 観測）
- **確率 0 と 1 の判定は `u < p`**
  - 境界値だけを返す偽 PRNG で `<=` にすると、p=0 で 1,000 回中 500 回事象が起きた
  - 通常の PRNG では、差が出る確率は 2⁻³² 程度。**普通のテストでは見つからない**（C1 ✅）
- 📋 メモ①〜③

## 8. で、未来は予測できたのか（🔥 山場その1）

- 数式、グラフ、ダッシュボード。ここまで十分に説得力がある
- 問いかけ：「で、未来は予測できたのか？」
- 次のスライドは 1 枚だけ：**No.**
- Numerical Precision ≠ Predictive Accuracy
- 現実の確率を 0.25、シミュレーターへの入力を 0.10 にしたとき、p̂ の 95% 区間が現実を含む割合（✅ `claims.md` C9）

  | N | 区間が現実を含む割合 | 対照（入力＝現実） |
  | ---: | ---: | ---: |
  | 10 | 0.646 | 0.926 |
  | 100 | 0.009 | 0.949 |
  | 1,000 以上 | 0 | 0.93〜0.96 |

  - N を増やすほど、区間は細くなり、**現実から離れる**
  - **N=10 では 6 割以上が「問題なし」に見える**。試行が少ないと、誤った仮定は隠れる
  - 📌 シミュレーターは入力しか再現できないので、構造上こうなる。新しい発見ではなく、定量化
- ナレーション
  - 100 万回シミュレーションしました。しかし、このシミュレーターは、最初に入力した 10% が正しいことを何一つ証明していません
  - 僕たちが精密に計算したのは、あくまで仮定です。未来ではありません
- **この自己反論を、発表の中核にする**

## 9. Known Limitations ―― 自分の限界を言う

- シミュレーションの限界（PRD §12.6）
  - 入力確率は実測値ではない
  - 確率分布は説明用の仮定
  - 実際の未来は、独立なベルヌーイ試行として観測できない
  - 試行回数を増やしても、モデル自体の誤りは解消されない
  - サンプリング誤差とモデルの不確実性は別物
  - 精密な数値は、科学的な妥当性を保証しない
  - AI の発展や社会の変化を忠実に再現しない
- 不確実性を認めることは、リスクを無視することではない。特定の予測を事実として受け入れることでもない
- 自分の検証の限界
  - 3 SE のテストは、0.001 の偏りを 1 回では約 63% しか検出できない（C5。理論 0.63）
  - 性能は Bun のメインスレッドで測っただけ。ブラウザの Worker は未測定
  - ナレーション分量は引用部分だけで、5 分に収まるとはまだ言えない（D2 ⚠️）

## 10. 仕様書も本番に出す前にレビューがいる（記事で増量）

- この発表の PRD を、書いたあとに検証した（`claims.md`）。**間違いが出た**
  - ❌ 「Anthropic の研究者」：Dario Amodei は CEO（§12.2 を「関係者」に修正）
  - ❌ 「100万回、あるいはそれ以上」：UFW の上限は 100万回（FR-02 と矛盾していた）
  - ❌ `slides/` を構成図に書いておきながら、「同じリポジトリにするか」は未決だった
  - 📭 Beta で平均が 0 または 1 のとき、**検証なしだと黙って 0 / 1 / NaN を返す**。CPython の `random.betavariate` は ValueError（S2）
  - 📭 「統計的に許容される範囲」の閾値が書いていなかった（S3。3 SE にしても検出力は約 63%）
- 自分の検証にも間違いがあった（取り下げた）
  - C6 の理論値を 0.495 と書いた。窓が平均中心でない前提の誤りで、正しくは 0.409
  - 最初は mulberry32 だけで測り、偏りに気づいて 2 種類で回し直した
- 📌 「仕様は、書いたとおりに動くか」を測る。**PRD も本番に出すものの 1 つ**

## 11. Production Readiness Review ―― 不確実でも安全性は上げられる

- 紹介するアプローチ（これで全部解決する、とは言わない）
  - Safety Evaluation / Continuous Monitoring / Staged Rollout / Independent Review / Human Oversight / Incident Response / Formal Verification
  - 形式検証は「形式化された仕様と、検証対象の性質に対して使える手法」として紹介
- 実在の例：Risk Report の「Current risk mitigations」
  - 「Training environment de-risking and monitoring, alignment assessments, monitoring and security controls.」（脅威モデル 1。📋 `references.md` §5）
  - 評価の**信頼度も一緒に書く**（"we are less confident in this assessment than we were in prior risk reports"）
- 数字が不確実でも、**測れる信頼度と、できる対策はある**
- Production Readiness Review を模したスライド

  ```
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

  - ⚠️ **発表上の比喩**であり、実際の安全性監査の結果ではない（スライドにも書く）

## 12. Ending

- 1 枚に 1 メッセージ、余計な説明をしない
  - We can simulate a million futures.
  - Yet, we cannot roll back reality.
  - Humanity is not production-ready.
- 最後の 1 枚
  - And yet, we're already in production.
- 発表を終える

---

## 検証前チェックリスト

- [ ] UFW 本体（Milestone 1〜2）の実装。デモの数値を測って §6 に写す
- [ ] ブラウザの Web Worker で、100 万回の所要時間とメインスレッドの応答性を測る（発表端末で）
- [ ] 発表端末で、オフライン・全画面・プリセット・キーボード操作を確認する
- [ ] Dario Amodei の 2025-09-17 の発言の動画か書き起こしを確認する（確認できなければ、スライドから外す）
- [ ] Hubinger の公式な肩書きを確認する（報道が割れている）
- [ ] Risk Report の発行日を確認する。Hubinger の「現行モデルのリスクは低い」に対応する章を読む
- [ ] 引用のスクリーンショットを撮る（Hubinger の投稿、Risk Report の表）。ライセンスと引用の範囲を確認する
- [ ] ライブデモが動かない場合のバックアップ（スクリーンショットと事前の計測結果）を用意する
- [ ] 乱数生成器を決める。多数 Seed の平均で偏りがないことを確認する（PRD §9.4）
- [ ] リハーサルで 5 分に収まるか測る（話す速さは仮定のまま）
- [ ] 公開前：コミットメッセージに、未確認の発言の断定を書いていないか確認する

## 制作メモ（制作の指示）

- 作る順番：slide → article
- スライドは **`yusukebe-creater`**（`slides/slides/` は ippon-slides で固定。元の指示の `slide-creater` は `slides/speakerdeck/` 用）
  - デザインはアイテムの中心寄せ、フォントサイズの変更（真ん中にポンと小さいものを置かない）
  - 他のプロジェクトの画像を持ってきてよい
  - 参考：https://qiita.com/shimagaji/items/8acd9b94dfe56fefc0dc
- 記事は `article-creater`（骨格：エピグラフ → この記事の結論 → 採番した本文、frontmatter、一次ソース）
  - スライドの各節を増量し、技術要素を足す（§7、§10 が記事向け）
  - **記事に画像は使えない。** mermaid などで図を作る
  - 参考：https://zenn.dev/meijin/articles/tech-article-output-recommend

## メモ（サンプルコード・資料）

### メモ①：標準誤差を測る（`sandbox/src/scenarios/standard-error.ts`）

```ts
// 多数の Seed で p̂ を取り、そのばらつきが √(p(1−p)/N) と合うかを見る
for (let seed = 1; seed <= SEEDS; seed++) {
  phats.push(countFixed(p, n, mulberry32(seed + SEED_OFFSET)) / n)
}
const empirical = stdDev(phats)
const prd = standardError(p, n)
// 対照：誤った式 √(p/N)。p=0.1 では 5% しか違わず見分けられないので p=0.5 も測る
```

### メモ②：階層と、試行ごとの引き直し（`hierarchical-sampling.ts`）

```ts
// 階層：モデルごとに p を 1 回だけ引く
countFixed(beta(alpha, b, rng), n, rng) / n

// 試行ごとの引き直し：κ が結果から消える
if (rng() < beta(alpha, b, rng)) events++
```

### メモ③：Beta の集中度（`beta-distribution.ts`）

- α = μκ、β = (1−μ)κ。平均 0.1・κ=50 は α=5、β=45（PRD の例と一致）
- 標準偏差の理論値は √(μ(1−μ)/(κ+1))

### メモ④：実行方法

```sh
cd sandbox
bun run verify         # 全シナリオ（約 5〜8 分）
bun run verify C5      # claims.md の ID で絞る
SEED_OFFSET=500000 EVIDENCE=reproduce bun run verify C4   # 独立再現
```

- 環境：Bun 1.4.3 / Apple M4 / macOS。2026-12-09
- 観測は `sandbox/data/*.jsonl` に残る（`.gitignore` 済み）
