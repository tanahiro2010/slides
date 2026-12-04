# references — AIがコードを書く時代に、僕はユニットテストをやめたい

| | |
| --- | --- |
| 調査日 | 2026-12-03 |
| 対象 | PRD.md / draft.md の断定文、Veritas（`@under18dev/veritas@0.2.2`）、Lean 4.36.0 |
| 用途 | slide.md / article.md（発表は 2026-12-05） |

## 確認した主張

| # | 主張 | 判定 | 根拠 |
| --- | --- | --- | --- |
| 1 | 誤った abs でも非負のテストだけなら通る（Slide 06） | ✅ 実測 | `sandbox/abs.ts` |
| 2 | Lean で `goodAbs x = x.natAbs` を全整数に対して証明できる（Slide 10） | ✅ 実測 | `sandbox/T2.lean` |
| 3 | 誤実装は同じ形の証明が通らない | ✅ 実測（注あり） | 同上。出るのは反例ではなく omega の失敗 |
| 4 | ポイント移動の保存則・残高不足の性質を証明できる（Slide 12） | ✅ 実測 | `sandbox/T2.lean`。ただし純粋関数のみ |
| 5 | Lean の証明はカーネルが機械的に検査する（Slide 11） | ✅ 一次 | Lean 公式 + `#print axioms` の出力 |
| 6 | Z3 は SMT ソルバー（Slide 11） | ⚠️ 一次だが表現が違う | Z3 の README は "theorem prover from Microsoft Research" と自称 |
| 7 | **Veritas は形式検証でユニットテストを置き換える** | ❌ **前提が違う（流れを変更して解消）** | 公式サイトは「テストが何を保証しているかを検証する」ツール |
| 8 | **Veritas に検証済みコンパイラ / Lean での JS 形式化がある** | ❌ **実装には無い** | リポジトリの構成と semantics.md |
| 10 | CompCert は検証済み C コンパイラ | ✅ 一次 | 公式 README / Leroy 2009 |
| 11 | JSCert は JS の形式化 | ✅ 一次（範囲に注意） | POPL 2014。ES5 のコア、Coq |
| 12 | VerifiedJS は JS の検証済みコンパイラ | ⚠️ 目標であって完成ではない | README は Lean 4 製の宣言。更新は 4 月で止まっている |
| 13 | AI で形式検証のコストが下がる | ⚠️ 部分的に支持 | vericoding ベンチ。Lean は 27%、Dafny は 82% |
| 14 | ubugeeei さんのコメントの内容 | ✅ 画像の原文と一致 | 下記。掲載許可は未取得 |

---

## 7. Veritas はユニットテストの置き換えではない

**判定: PRD の位置づけと実物がずれている。発表前に決める必要がある。**

- [公式サイト](https://veritas.under18.dev/) — 一次
  > Specification-aware test verification for TypeScript with Vitest, Jest or the Node.js test runner.
  - 入力は README・ドキュメント・テスト。出力は mutant・反例・証明
  - 「テストをやめる」ではなく「テストが何を保証しているか測る」
- [リポジトリ README](https://github.com/under18dev/veritas) — 一次
  > It does not claim that code is correct. Every result states what was checked, under which model and bounds, and what remains unknown.
- [docs/concepts/semantics.md](https://github.com/under18dev/veritas/blob/main/docs/concepts/semantics.md) — 一次
  - 形式検証の対象は、真偽値と整数だけを扱う副作用なしの純粋関数
  - 整数の既定範囲は `[-10000, 10000]`。配列は最大 3 要素（上限 8）
  - ステータスは `proven_within_model`。「実装は正しい」とは読まない
  - Lean 側は `kernel_checked`。`sorry` / `admit` / `native_decide` / 追加 axiom があれば検証済みと扱わない（ADR 0005）
- 状況（`gh api` / npm registry で取得）

| | |
| --- | --- |
| リポジトリ作成 | 2026-11-19 |
| 最終 push | 2026-11-27 |
| コミット数 | 884 |
| npm 初版 / 最新 | 0.0.0-stage（2026-11-20）/ 0.2.2（2026-11-21） |
| ライセンス | Apache-2.0 |
| スター | 3 |

### 記事に使える切り口

- **発表の流れは「Veritas を作っていて、テストを置き換えた方が早いのでは、と思った」に決定済み**（PRD.md の Chapter 2、Slide 06 が転換点）。作ったものは「テストを検証するツール」で、置き換えは作っている途中で出た仮説。この差をそのまま語る
- Slide 19 の「実際に動くもの」は、サイトの 30 秒デモがそのまま使える（README が `total > 1000` と `>= 1000` で食い違う例）
- 逆に「Veritas で置き換えを実現した」とは**書けない**。PRD の非目的（完成済み基盤として紹介しない）とも合う

## 8. 検証済みコンパイラ・JS の Lean 形式化は Veritas に無い

**判定: 構想として扱う（PRD 通り）。**

- `packages/` を見ると `solver-z3` と `solver-lean` はあるが、コンパイラや JS 意味論に当たるものは無い（ツリーを `lean|compil|semantic|z3` で grep）
- `solver-lean` は整数・真偽値のモデルを Lean に出力して `lake build` するだけ
- ADR 0005 に「モデルと実装の対応は、別途示さない限り**未達の義務**として報告する」とある。**Slide 20 のギャップは Veritas 自身がすでに認めている**。引用できる

## 10〜12. 先行研究

### CompCert — ✅

- [CompCert README](https://github.com/AbsInt/CompCert)
  > the generated assembly code is formally guaranteed to behave as prescribed by the semantics of the source C code.
  - Coq で検証。ARM / PowerPC / RISC-V / x86 向け
- [Leroy, "Formal Verification of a Realistic Compiler", CACM 52(7), 2009](https://xavierleroy.org/publi/compcert-CACM.pdf) — 二次ではなく原論文
  - 保存の基準は「ソースが安全なら、生成コードの挙動はソースの挙動のどれか」。等価ではない
  - 検証対象は Clight（C のサブセット）。PRD 8.2 の「意味保存性の証明が要る」の裏付けになる

### JSCert — ✅ 範囲に注意

- [Bodin et al., "A Trusted Mechanised JavaScript Specification", POPL 2014](https://www.doc.ic.ac.uk/~mbodin/esplorado/popl14.pdf)（検索結果の要約から。本文は未精読）
  - ES5 のコアを Coq で帰納的に定義。参照インタプリタ JSRef を OCaml に抽出し、JSRef が JSCert に対して正しいことを証明
  - Array ライブラリは含まない
  - コンパイラではなく**意味論**。Approach B の土台に当たる
- [jscert/jscert](https://github.com/jscert/jscert) — 最終 push 2024-02-05。アーカイブはされていない

### VerifiedJS — ⚠️ 目標であって完成品ではない

- [BasisResearch/VerifiedJS](https://github.com/BasisResearch/VerifiedJS) — 一次（`gh api` で取得）
  - 作成 2026-03-08、最終 push 2026-04-12、スター 12、**ライセンス無し**
  - リポジトリの description は "A vibe-slopped verified compiler maybe?"
  - README の宣言は「ES2020 全体から WebAssembly への、Lean 4 製の検証済みコンパイラ」。ただし**宣言**にすぎない
  - [Issue #1](https://github.com/BasisResearch/VerifiedJS/issues/1)（2026-11-03、未返信）が「諦めたのか」と聞いている
- 二次: danbri/factoidal の Issue #1252 に、固定コミットで `ClosureConvertCorrect` の証明がビルドに失敗する報告がある。**自分では再現していない**
- 切り口: PRD の Approach A（Lean → JS）ではなく、JS → Wasm の逆向き。Approach B の変種として並べられる

> 「PRD にある VerifiedJS」は実在した。ただし実装の保証範囲は**自分で `lake build` して確かめていない**。スライドでは「Lean 上で JS コンパイラの検証に挑戦中のプロジェクトがある」までに留める。

## 13. AI で形式検証のコストは下がるか

**判定: 方向は支持、数字は言語で大きく違う。**

- [Dougherty et al., "A benchmark for vericoding", arXiv 2509.22908](https://arxiv.org/abs/2509.22908) — 一次（arXiv API で要旨を取得）
  > We find vericoding success rates of 27% in Lean, 44% in Verus/Rust and 82% in Dafny using off-the-shelf LLMs.
  - 仕様 12,504 件（Dafny 3,029 / Verus 2,334 / Lean 7,141）
  - Dafny の純粋な検証は 1 年で 68% → 96% に伸びた
- 検索結果の要約から（原文は未精読）: miniF2F-Dafny（arXiv 2512.10187）は Dafny の自動化だけで 40〜45% が空の証明で解ける
- 切り口: 発表は Lean を推している。**Lean は 3 言語で最も成功率が低い**。反論として先に出しておくと強い。数字は 2025 年のもので、現行モデルの値ではない

---

## 自分の計測

環境: Lean 4.36.0 (arm64-apple-darwin24.6.0) / Node.js v26.14.0 / 2026-12-03。ファイルは `sandbox/` に置いた。

### 1. TypeScript: 誤った abs（Slide 06）

```sh
node --experimental-strip-types sandbox/abs.ts
```

```
non-negative tests: passed
myAbs(-1) = -1 (expected 1)
```

バグは `x === -1` の 1 点だけにした。非負のケースだけなら全部通る。`-1` で初めて落ちる。

### 2. Lean: 証明できるもの・できないもの

```sh
lean sandbox/T2.lean
```

| 定理 | 結果 |
| --- | --- |
| `goodAbs_eq`（すべての整数 x で `goodAbs x = x.natAbs`） | ✅ 通る |
| `transfer_conserves`（移動後の総量が保存される） | ✅ 通る |
| `transfer_insufficient`（残高不足なら `none`） | ✅ 通る |
| `myAbs_eq`（誤実装に同じ証明） | ❌ `omega could not prove the goal` |

```
'goodAbs_eq' depends on axioms: [propext, Quot.sound]
'transfer_conserves' depends on axioms: [propext, Quot.sound]
'transfer_insufficient' depends on axioms: [propext, Quot.sound]
```

- `sorry` も追加 axiom も無い。Veritas の `kernel_checked` 基準と同じ
- **注意**: 誤実装で出るのは「証明に失敗した」というエラーで、**反例は出ない**。反例が欲しいなら Z3 の仕事（Slide 11 の役割分担はこの実測と合う）
- `transfer` は `Nat` で書いた。「残高が負にならない」は型が保証するので、性質としては自明になる。スライドで見せるなら `Int` 版にするか、そう断る
- 検証したのは純粋関数だけ。DB・並行実行は対象外（PRD の注記どおり）

### 3. 手違いの記録

最初に書いた `myAbs_eq` と `transfer_insufficient` は、証明の書き方が悪くて落ちた。バグが原因ではなかった。直したら後者は通り、前者は意図どおり落ちた。**スライドに「証明が通らない＝バグ」と書くときは、証明の書き方が悪い場合もあると分けること。**

---

## 14. ubugeeei さんのコメント

- `img/ubugeei.png` を確認した。PRD は当初 `img/ubugeeei.png` と書いていたが、実ファイル名は `ubugeei.png`。PRD は修正済み
- PRD が挙げる 3 点は、原文と合っている
  - 「形式化されたとして、実装がそれ通りになっているかのテストは消えない」
  - 「コアモデルを形式化できてもエッジケースやワークアラウンドまで全て形式化するのはコスパ悪い」
  - 「形式も読みづらいから運用がだるい」
- 画像には発表者本人（tanahiro2010）の発言と、「教えて有識者」という呼びかけも入っている。トリミングするかは決めること
- 掲載許可は未取得（PRD のチェックリストにも残っている）

### 記事に使える切り口

- 1 点目は Veritas の ADR 0005 と同じ指摘。**反論は Veritas 自身の設計にすでに入っている**、と繋げられる

---

## 文体・スライドの注意（Qiita 2 本から）

draft と PRD が参照している記事を読んだ。事実ではなく**書き方**の裏取り。

- [AI 生成記事から「AI臭さ」を抜いて、自然な形にするために試行錯誤した記録](https://qiita.com/yama3133/items/16907c517a6e745adda1)（yama3133、2026-09-05）
  - 禁止語に追加された例: 「地味に」「コケた」「正面から」「効いていた」。「1回コケました」→「1回失敗しました」
  - 太字の多用は読みにくい。目安の数ではなく「本当に重要な一握り」だけにする
  - 冒頭で立てた疑問は結論で必ず回収する
  - 筆者の結論: 他人の型を借りるより、**自分の過去記事を実測して基準にする**方が確かだった
  - → 自分の文体は既存の記事（blog.tanahiro2010.com）から実測する。メモリの「slide notes & tone」とも一致する
- [AI 生成そのままのスライドを使った登壇が多すぎて…](https://qiita.com/shimagaji/items/8acd9b94dfe56fefc0dc)（shimagaji、2026-09-24。draft が対策を指定）
  - AI 臭いスライドの 3 特徴: ①見出しの主語と述語の間に読点 ②大きな数字を 3 つ並べる構造 ③カードを並べるが文字が収まっていない
  - 「AI だけでは 70 点。残りは自分の言葉と、受け手への配慮」
  - → slide.md では見出しに読点を入れない。3 つ並べの数字カードを作らない。文字は折り返しと最小サイズを実機で確認する
- [技術記事のアウトプットのすすめ](https://zenn.dev/meijin/articles/tech-article-output-recommend)（meijin、draft が参照）
  - 技術記事を 5 種類に分類。本記事は「お気持ち表明のポエム」と「概念を教える記事」の間にある
  - 概念記事は「自分が手を動かした経験」と「読者の前提知識の言語化」が要る。実測と PRD の「聴衆の前提」がそれに当たる

> ⚠️ 上の「Slide 06 のようなスライド・記事に落とす」部分は slide.md / article.md がまだ空なので、**今回は反映先が無い**。書くときの制約としてここに残す。

---

## 未確認・積み残し

- [ ] VerifiedJS を `lake build` した結果（ビルドが通るか、`sorry` がいくつ残っているか）
- [x] JSCert の POPL 論文本文を確認（2026-12-04）。ES5 の形式化。パーサー無し、標準ライブラリは Object / Function / Boolean / Number / Errors が中心で残りは対象外。Array を含まないという記述は**論文では確認できなかった**ので article から外した
- [x] Z3 の反例は Veritas 経由で取得済み（`sandbox/veritas-demo/RUN.md`）
- [x] Veritas の Lean の `unknown` の原因: 主張が偽だったため。`>=` に直すと `kernel_checked`（同 RUN.md 追記）
- [ ] 「Lean で `Int` 版の `transfer`」を書き直した証明
- [ ] Slide 19 用のスクリーンショット（`npx veritas run` の実行）
- [ ] ubugeeei さんの掲載許可
- [ ] 新しい流れでは Veritas 紹介（Slide 03〜05）が冒頭に来る。Slide 05 用の `npx veritas run` の実行結果を先に取得する
- [ ] 「AI が生成したテストは実装と同じ誤解を共有する」（Slide 05）を裏づける研究。**今回は探していない**。ここが発表の出発点なので一番優先

## 探したが取れなかったもの

- VerifiedJS の公式な保証範囲の説明 — README の宣言だけで、証明の完成度を示す一次資料は見つからなかった
- 2026 年時点の vericoding の最新リーダーボード — 要旨にある 2025 年の数字のみ

- VerifiedJS（2026-12-04 再確認）: 最終 push 2026-04-12 のまま、Issue #1 のコメントは 0 件
