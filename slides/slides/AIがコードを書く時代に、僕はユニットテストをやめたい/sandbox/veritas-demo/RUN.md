# Veritas を手元で動かしたログ（2026-12-03）

環境: Node.js v26.14.0 / vitest 5.1.2 / @under18dev/veritas 0.2.2

```sh
npm install -D vitest typescript @under18dev/veritas
npx veritas init --yes
npx veritas run --profile standard --offline
```

mutate: {"killed":7,"survived":1} / findings: 2
  [suspected medium] src/pricing.ts#discountAmount may not satisfy "total >= 1000"
  [confirmed medium] no test detects total > 1000 -> total >= 1000 at src/pricing.ts:2

```sh
npx veritas spec list
npx veritas spec accept P-9c3a5e450416 --reason "README says 1000 or more" --actor me
npx veritas prove --engine z3
```

P-9c3a5e450416: counterexample_found {"total":"1000"}
[confirmed high] discountAmount does not satisfy "total >= 1000" for {"total":"1000"} (within the model)

```sh
npx veritas prove --engine lean
```

claim C-5456654a1c28=unknown / stage prove=partial（原因は下の追記）

## 追記（2026-12-04）: Lean の unknown の原因

`VeritasProof.lean` を `lake build` で直接動かすと `omega could not prove the goal`。
Lean は正常で、証明しようとした主張が偽（total = 1000 で仕様違反）だった。
Lean は偽の主張に反例を出さず失敗するだけなので、Veritas は `unknown` と報告する。

`src/pricing.ts` を `total >= 1000` に直して再実行:

```sh
npx veritas prove --engine lean   # P-9c3a5e450416 (lean): proven_within_model [kernel_checked]
npx veritas prove --engine z3     # P-9c3a5e450416: proven_within_model
```
