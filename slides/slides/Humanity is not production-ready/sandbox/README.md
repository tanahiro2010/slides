# sandbox — PRD の主張を確かめるコード

`../claims.md` に書いた主張を、実際に動かして確かめるためのコードです。
UFW（Unlimited Future Works）の実装ではなく、**PRD の数式や設計が書いてある通りに動くか**を見るための検証用です。

## 動かし方

[Bun](https://bun.sh) が要ります。依存パッケージはありません。

```sh
bun run verify          # すべて実行（約 5〜8 分。重いのは 100 万回 × 多数の Seed の測定）
bun run verify C5       # claims.md の ID で絞り込む
```

`C1` は `C1a`・`C1b` に合い、`C10`・`C11` には合いません。

Seed の範囲をずらして、同じ測定をやり直すこともできます（独立した再現）。

```sh
SEED_OFFSET=500000 EVIDENCE=reproduce bun run verify C4
```

## 出力

観測はすべて `data/<EVIDENCE>.jsonl`（既定は `data/evidence.jsonl`）に 1 行 1 観測で残ります。
`data/` は `.gitignore` 済みです。結果の要約は `../claims.md` にあります。

```json
{"seq":10,"claim":"C2","kind":"obs","params":{"prng":"mulberry32","seed":42,"N":1000000,"p":0.1},"result":{...},"resultSha256_16":"..."}
```

- `kind` が `obs` なら本測定、`control` なら対照です
- 対照は「その測定に、主張を確かめる力があるか」を示します（例: わざと壊した実装で、テストが落ちるか）

## 構成

```
src/
├── run.ts              シナリオの一覧と実行
├── lib/
│   ├── prng.ts         Seed 付き PRNG（mulberry32 / xoshiro128**）と境界値用の偽 PRNG
│   ├── engine.ts       固定確率モデル。結果は Uint8Array に詰める
│   ├── beta.ts         検証用の Beta サンプラー（引数の検証はあえて入れていない）
│   ├── stats.ts        平均・標準偏差・正規分布など
│   ├── evidence.ts     証跡レコーダ。すべての観測がここを通る
│   └── scenario.ts     シナリオの型と SEED_OFFSET
└── scenarios/          1 ファイル = claims.md の主張 1 つ以上
    ├── boundaries.ts            C1   確率 0% / 100%
    ├── reproducibility.ts       C2 C3 C10   Seed・チャンク幅・PRNG
    ├── standard-error.ts        C4   標準誤差の式
    ├── convergence.ts           C5 C6   収束の許容範囲、UI モックの数値
    ├── beta-distribution.ts     C7   Beta の平均と集中度
    ├── hierarchical-sampling.ts C8 S1   階層サンプリング
    ├── precision-vs-accuracy.ts C9   計算の精度と予測の妥当性
    ├── performance.ts           C11  100 万回の所要時間
    ├── silences.ts              S2 S4   PRD が書いていないこと
    └── prd-reading.ts           D1 D2   PRD の時間配分とナレーション分量
```

## 読むときの注意

- 各シナリオの先頭コメントに、何を確かめるか・対照は何かを書いています
- **PRNG は 2 種類で測っています。** 片方（mulberry32）には、100 万回 × 1,000 Seed の規模で偏りが出ました。1 種類の結果だけを結論にしないためです
- `performance.ts` が測るのは Bun のメインスレッドです。ブラウザの Web Worker での性能ではありません
- `prd-reading.ts` の話す速さ（1 秒あたり 4〜6 字）は出典のない仮定です
