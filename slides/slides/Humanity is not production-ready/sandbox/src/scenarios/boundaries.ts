import { runFixed, sum } from '../lib/engine.ts'
import { rec } from '../lib/evidence.ts'
import { boundaryRng, PRNGS } from '../lib/prng.ts'
import type { Scenario } from '../lib/scenario.ts'

// C1: 確率 0% は一度も起きず、確率 100% は毎回起きる（PRD §13.1）。
// 対照: 0 と 1−ε だけを返す偽 PRNG。`<` なら正しく、`<=` だと p=0 で壊れる。

const N = 1_000_000
const N_CONTROL = 1_000

const claimId = (p: number) => (p === 0 ? 'C1a' : 'C1b')

function run() {
  for (const [prng, make] of Object.entries(PRNGS)) {
    for (const p of [0, 1]) {
      const events = sum(runFixed({ p, n: N, rng: make(42) }))
      rec(claimId(p), 'obs', { prng, p, N }, { events })
    }
  }

  for (const cmp of ['lt', 'le'] as const) {
    for (const p of [0, 1]) {
      const events = sum(runFixed({ p, n: N_CONTROL, rng: boundaryRng(), cmp }))
      rec(claimId(p), 'control', { prng: 'boundary', cmp, p, N: N_CONTROL }, { events })
    }
  }
}

export const scenario: Scenario = { ids: ['C1'], title: '確率 0% / 100% の境界', run }
