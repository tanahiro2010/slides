# AIがコードを書く時代に、僕はユニットテストをやめたい

**このドラフトは、検証の途中段階のもの。** slide.md / article.md は未作成（作る順は slide → article。slide は `yusukebe-creater`、article は `article-creater`）。
手元で測れたのは §4・§5 の TypeScript と Lean のコードだけ。Veritas の「置き換え」は**未実証の仮説**で、数値や結論は確定していない。

**経緯メモ:** 発表は 2026-12-05（枠 20 分、話す時間 16 分、質疑 4 分）。ubugeeei さんのコメント画像（`img/ubugeei.png`）の掲載許可は**未取得**。許可が取れなければ §9 の山場は引用の形を変える。

詳細なスライド割りは `PRD.md`、裏取りは `references.md` を正とする。

## 一次ソース

- Veritas 公式サイト: https://veritas.under18.dev/
- Veritas リポジトリ（最終 push 2026-11-27、`@under18dev/veritas@0.2.2`）: https://github.com/under18dev/veritas
- Veritas の `docs/concepts/semantics.md` / `docs/adr/0005-lean-backend.md`（同リポジトリ）
- Lean 4.36.0（実測に使用）: https://lean-lang.org/
- Z3（README は "theorem prover from Microsoft Research"）: https://github.com/Z3Prover/z3
- CompCert README: https://github.com/AbsInt/CompCert
- Leroy「Formal Verification of a Realistic Compiler」（CACM 52(7), 2009-07）: https://xavierleroy.org/publi/compcert-CACM.pdf
- JSCert, Bodin et al.（POPL 2014）: https://www.doc.ic.ac.uk/~mbodin/esplorado/popl14.pdf
- VerifiedJS（作成 2026-03-08、最終 push 2026-04-12）: https://github.com/BasisResearch/VerifiedJS
- vericoding ベンチマーク（arXiv 2509.22908, 2025）: https://arxiv.org/abs/2509.22908

## 表現のルール（slide でも守る）

- ❌「形式検証でバグがなくなる」→ ⭕「定義したモデル・仕様・前提の範囲で、指定した性質が成り立つ」
- ❌「Veritas はユニットテストを置き換える」→ ⭕「Veritas は今はテストを検証するツール。置き換えは作っている途中で出た仮説」
- ❌「テストは無意味」→ ⭕「ユニットテストの一部を、形式化できるドメインロジックについて置き換えられるか」
- 「証明の正しさ」と「仕様の妥当性」を書き分ける。証明が通っても、仕様が間違っていれば意味がない
- 「Lean でコンパイラを書いた」と「コンパイラが正しいと証明した」を書き分ける。後者には意味論の定義と保存性の証明が要る
- 検証済みコンパイラ・JS の Lean 形式化は、**Veritas の実装済み機能として書かない**
- VerifiedJS は「Lean 上で JS コンパイラの検証に挑戦しているプロジェクトがある」まで。完成品としては書かない
- 統合テスト・E2E・UI テスト・パフォーマンステストを廃止するとは言わない
- ubugeeei さんのコメントは**否定せず、最後まで残る課題として出す**。掲載は許可を得てから
- スライドの見出しに読点を入れない。数字カードを 3 つ並べない（shimagaji の指摘。`references.md` 参照）

## タイトルまわり

- 題名：AIがコードを書く時代に、僕はユニットテストをやめたい
- 副題：形式検証によるソフトウェア品質保証の再考
- 一言（記事冒頭のエピグラフ）

  > Veritas を作っていて、テストを検証するより置き換えた方が早い気がしてきました。
  > 発表の 2 日前、それはまだ早いと言われました。

  - 候補②：テストは通りました。でも、それは正しいという意味ではありませんでした。
  - 📌 ①は §3 の転換と §9 の反論の両方を指す。軸と一致している
- 発表者：田中博悠 / tanahiro2010
- 自己紹介：maintainer of Dupin / ccusage、founder of under18dev
  - AI 駆動開発を日常的に実践
  - Veritas の開発者。この発表の話は、Veritas を作る中で出てきた

## つかみ

- きっかけ：Veritas（テストが何を保証しているかを検証するツール）を作っていた
- 最初に思ったこと：テストの質を測る仕組みが、あと少しでテストの代わりになりそうだ
- ……と考えていたら、疑問が増えた
  - AI が書いたテストは、本当に有効なのか
  - 実装とテストが、同じ誤った前提を共有していないか
  - テストが通ることは、実装が正しいことなのか
- 問いかけ：「それ、本当に正しいんですか？」

## この発表のスタンス

- ユニットテストを否定する発表にはしない
- 結論は出さない。「やめたい」と思った理由と、まだ足りないものを出す
- 研究段階の仮説は、そう言う
- 「形式検証はすごい」ではなく「手元で測ったらこうだった」を出す
- 検証できなかったものは「できなかった」と書く

---

## 1. 自己紹介 ―― 1 分

- 上の「タイトルまわり」の自己紹介をそのまま使う
- 最小限。Veritas の話に入るための 1 枚
  - 画像：`img/` に顔写真があれば入れる（無ければ省く）

## 2. Veritas を作っています ―― 3 分

- Veritas は、TypeScript のテストが何を保証しているかを検証するツール
  - 仕様（README・ドキュメント・JSDoc・履歴）を読み、コードとテストと突き合わせる
  - ミューテーションテスト、Z3、Lean 4 による証明を使う
  - **点数は出さない。** 反例・生き残った mutant・証明の範囲を出す
- 入れ方（公式サイト）
  - `npm install -D @under18dev/veritas` → `npx veritas init --yes` → `npx veritas run --profile standard`
- 小さな例（公式サイトの 30 秒デモ）
  - README は「1000 以上」、コードは `total > 1000`
  - 出力：`no test detects total > 1000 -> total >= 1000 at src/pricing.ts:3`
  - 反例は Z3 が出し、JavaScript で再生して確認する
- 📌 作成は 2026-11-19。npm の最新は 0.2.2（2026-11-21）。コミット 884 件、スター 3
- 📌 **現時点ではテストの検証ツール。** 検証済みコンパイラも、JS の Lean 形式化も入っていない
- 実装済み / 実験中 / 構想を、アーキテクチャ図で色分けする
  - 形式検証の対象は、真偽値と整数だけを扱う副作用なしの純粋関数
  - 整数の既定範囲は `[-10000, 10000]`、配列は最大 3 要素
  - Lean は `kernel_checked`。`sorry` / `admit` / `native_decide` / 追加 axiom があれば検証済みと扱わない
- Slide 05 は `npx veritas run` の実行結果のスクリーンショット（ライブデモはしない）
  - ⬜ 未取得。発表前に撮る

## 3. 作っていて、ふと思った ―― 転換

- Veritas は、仕様から性質を作って Z3 や Lean で確かめる
- それなら、テストを経由せず、性質そのものを証明すればいいのでは
- 🔥 **テストを検証するより、ユニットテストを置き換えた方が早いのではないか**
- 📌 この時点では仮説。Veritas にその機能は無い
- ここから先は、この疑問を掘り下げる

## 4. AI はテストも書く ―― そこにある問題

- AI はコードを書ける。要求から実装を生成するコストは下がった
- いまの流れ
  1. 人間が要件を出す
  2. AI が実装を書く
  3. AI がユニットテストを書く
  4. CI でテストを回す
  5. 通る
- 問題はここ：実装とテストが**同じ誤った解釈**から生まれたら、通っても要求を満たすとは限らない
  - AI が書いたコードを AI が書いたテストで確かめること自体が悪いのではない
  - 足りないのは、**独立した正しさの基準**
- ⬜ この主張を裏づける研究は探していない（`references.md` の積み残し）

## 5. テストが通ることと、正しいこと

- 例：整数の絶対値を返す関数
- ✅ 実測（Node v26.14.0、📋 メモ①）
  - 誤実装は `x === -1` の 1 点だけ間違えた
  - 非負の入力 `0, 1, 5, 100` のテストは全部通る
  - `myAbs(-1)` は `-1` を返す（期待は `1`）
- Coverage is not Correctness。4 つを区別する
  - コードカバレッジ
  - テストケースの網羅性
  - 仕様への適合性
  - 数学的な正しさ
- 100% のカバレッジは、すべての入力・状態に対する正しさを保証しない
- 図：点（ユニットテストは選んだ入力だけ）と領域（形式検証は定義した領域全体）
  - 有限個の例を増やす以外の道がある

## 6. 形式検証とは

- ソフトウェアが、数学的に定義した仕様や性質を満たすことを確かめる手法
- 出てくる言葉：形式仕様 / 事前条件 / 事後条件 / 不変条件 / 証明
- 例の言い換え
  - テスト：`abs(5) == 5`、`abs(-3) == 3` を並べる
  - 形式検証：すべての整数 x について `abs(x) = |x|`
- ✅ Lean で証明できた（📋 メモ②）
  - 正しい実装 `goodAbs` は通る。使った axiom は `propext` と `Quot.sound` だけ（`sorry` なし）
  - 誤実装 `myAbs` に同じ証明を書くと `omega could not prove the goal` で落ちる
  - 📌 落ちるだけで**反例は出ない**。反例は Z3 の仕事
- Lean と Z3 の役割
  - Lean：定理証明支援系。証明をカーネルが機械的に検査する
  - Z3：SMT ソルバー。制約の充足可能性を判定し、反例を探せる
  - 📌 Z3 の README は自分を "theorem prover" と呼んでいる。スライドでは SMT ソルバーと書く

## 7. ドメインロジックに当てる ―― ポイント移動

- 題材：ポイントの移動
- 性質
  - 移動量は正
  - 残高が足りなければ成立させない
  - 移動後の残高は負にならない
  - 移動の前後でポイントの総量が変わらない
- ✅ Lean で 2 つ証明できた（📋 メモ②）
  - `transfer_conserves`：移動後の合計が移動前と同じ
  - `transfer_insufficient`：残高不足なら `none`
- 📌 `Nat` で書いたので「残高が負にならない」は型が保証する。性質としては自明。スライドで見せるなら `Int` 版にするか、そう断る
- 📌 最初に書いた証明は、書き方が悪くて落ちた。「証明が通らない = バグ」とは限らない
- 限界：DB や並行実行まで含めた正しさは、別にモデル化が要る

## 8. 形式検証はなぜ広まらないのか。AI で下げられるか

- 広まらない理由
  - 形式仕様を書くコスト
  - 証明を作るコスト
  - 専門知識
  - 実装を変えたときの証明の修復
  - 仕様と証明の読みにくさ
  - 既存システムへの導入
- AI に任せられそうな作業

  | 作業 | AI による支援 |
  | --- | --- |
  | 要件定義 | 自然言語から形式仕様へ |
  | 証明作成 | 証明の生成・探索 |
  | 証明修復 | 実装変更への追従 |
  | 仕様理解 | 自然言語での説明 |
  | 検証 | 検証結果に基づく修正 |

- 分業：**AI が証明を書き、検証器が確かめる。** AI を信じず、出力を検証する
- 提案する流れ
  1. 人間が自然言語で要求を書く
  2. AI が形式仕様を作る
  3. **人間が形式仕様の妥当性を確認する**
  4. AI が実装と証明を作る
  5. 検証器が証明を確認する
  6. 失敗したら AI が実装か証明を直す。**人間の承認なしに仕様を弱めない**
  7. 成功したら CI/CD へ
- ✅ 数字（vericoding ベンチマーク、arXiv 2509.22908。要旨から）
  - 仕様 12,504 件。成功率：Lean 27% / Verus 44% / Dafny 82%（既製の LLM）
  - Dafny は 1 年で 68% → 96%
  - 📌 **この発表が使う Lean が、3 言語で一番低い。** 先に出して反論に備える
  - 📌 2025 年の数字。現行モデルの値ではない

## 9. 仕様と実装の間にあるギャップ ―― 検証済みコンパイラ（構想）

- 形式モデルを証明しても、別に書いた JavaScript がそのモデルと一致するとは限らない
  - 📌 Veritas の ADR 0005 は、これを「別途示さない限り未達の義務」として報告すると決めている
- 構想（**Veritas の実装済み機能ではない**）
  - Approach A：Lean でドメインロジックを書く → Lean 上で仕様への適合を証明 → JS にコンパイル → コンパイラの意味保存性も証明
  - Approach B：JS の構文と意味論を Lean で形式化し、JS の実装を検証対象にする
  - 初期は副作用のないドメインロジックのサブセットに限る
- 先行研究（保証範囲を確認したもの）
  - CompCert：Coq で検証された C コンパイラ。ARM / PowerPC / RISC-V / x86 向け。保存の基準は「ソースが安全なら、生成コードの挙動はソースの挙動のどれか」
  - JSCert：ES5 のコアを Coq で定義した**意味論**。コンパイラではない。Array ライブラリは含まない。論文本文は未精読
  - VerifiedJS：Lean 4 製の JS → Wasm 検証済みコンパイラを目指すプロジェクト。README は ES2020 全体を目標に掲げる
    - 最終 push 2026-04-12、ライセンス無し、Issue #1 が「諦めたのか」と問うたまま未返信
    - 🔥 **「Lean で JS の検証済みコンパイラ」はもう誰かが始めていて、止まっている**
    - ⬜ `lake build` は未実行。完成度は未確認
- 検証できても残るもの
  - 仕様そのものの欠陥
  - モデルと実行環境の差
  - 検証していない外部依存
  - 検証対象外の挙動
  - 信頼の土台（カーネル、コンパイラ）
- 「バグがなくなる」は、検証対象と前提を言ってから使う

## 10. まとめ ―― 研究は続く（🔥 山場）

- 言いたいこと：正しくコードを書くことから、何が正しいのかを定義することへ
- ユニットテストを全部やめられる、という結論ではない
  - 形式化できるドメインロジックのテストの一部を、形式検証で置き換えられるか
  - AI で形式検証の費用対効果が変わるか。これが今後の研究課題
- 残す：統合テスト / E2E / UI テスト / 実行環境や外部サービスとの互換性確認 / パフォーマンステスト
- 🔥 最後に、発表 2 日前にもらった反論（`img/ubugeei.png`）
  - 画像：Discord のスクリーンショット。上に「Thank you!」、下に「研究は続く。」
  - 引用（原文）
    - 「形式化されたとして、実装がそれ通りになっているかのテストは消えないし、コアモデルを形式化できてもエッジケースやワークアラウンドまで全て形式化するのはコスパ悪いし、形式も読みづらいから運用がだるい」
  - 指摘は 3 つ：実装との整合確認は消えない / エッジケースの形式化は割に合わない / 読みづらく運用が重い
  - 1 つ目は Veritas の ADR 0005 と同じ指摘。**反論は Veritas の設計にすでに入っていた**
  - 📌 画像には発表者自身の発言も入っている。トリミングするか決める
- 締めの一言：「ということで、僕はユニットテストをやめたいのですが、どうやらまだ研究が必要みたいです。ありがとうございました。」

## 検証前チェックリスト

- [ ] 誤実装と非負テストのコード（📋 メモ①）を発表用に短くする
- [ ] Lean の証明（📋 メモ②）を `Int` 版のポイント移動に書き直す
- [ ] 比較図（テスト = 点 / 形式検証 = 領域）
- [ ] AI を使った開発フローの図
- [ ] Veritas のアーキテクチャ図。実装済み・実験中・構想を色分け
- [ ] `npx veritas run` の実行結果のスクリーンショット（Slide 05）
- [ ] 「AI が書いたテストは同じ誤解を共有する」を裏づける研究を探す
- [ ] VerifiedJS を `lake build` して、`sorry` の数を数える
- [ ] JSCert の論文本文を読む
- [ ] ubugeeei さんの掲載許可を取る
- [ ] 15〜17 分に収まるか通しで測る
- [ ] PDF のバックアップ

## メモ（サンプルコード・資料）

### メモ① 誤った abs（TypeScript）

`sandbox/abs.ts`。実行：

```sh
node --experimental-strip-types sandbox/abs.ts
```

```ts
function myAbs(x: number): number {
  if (x === -1) return -1;   // バグ
  return x < 0 ? -x : x;
}
const okCases: [number, number][] = [[0,0],[1,1],[5,5],[100,100]];
for (const [i,e] of okCases) console.assert(myAbs(i)===e, `FAIL ${i}`);
console.log('myAbs(-1) =', myAbs(-1), '(expected 1)');
```

出力：

```
non-negative tests: passed
myAbs(-1) = -1 (expected 1)
```

### メモ② Lean の証明

`sandbox/T2.lean`。実行：`lean sandbox/T2.lean`（Lean 4.36.0）

```lean
def goodAbs (x : Int) : Int := if x < 0 then -x else x

theorem goodAbs_eq (x : Int) : (goodAbs x) = (x.natAbs : Int) := by
  unfold goodAbs; split <;> omega

def transfer (a b n : Nat) : Option (Nat × Nat) :=
  if 0 < n ∧ n ≤ a then some (a - n, b + n) else none

theorem transfer_conserves (a b n a' b' : Nat)
    (h : transfer a b n = some (a', b')) : a' + b' = a + b := by
  unfold transfer at h; split at h <;> simp_all <;> omega
```

`#print axioms` の出力（3 定理とも同じ）：

```
'goodAbs_eq' depends on axioms: [propext, Quot.sound]
```

誤実装 `myAbs` に同じ証明を書くと：

```
error: omega could not prove the goal
```

### メモ③ Veritas の状態を取ったコマンド

```sh
gh api repos/under18dev/veritas --jq '{created_at,pushed_at,license:.license.spdx_id,stars:.stargazers_count}'
curl -s https://registry.npmjs.org/@under18dev%2Fveritas
gh api repos/BasisResearch/VerifiedJS --jq '{created_at,pushed_at,license:.license.spdx_id,stars:.stargazers_count}'
```
