import { runFixed } from '../lib/engine.ts'
import { rec } from '../lib/evidence.ts'
import { PRNGS } from '../lib/prng.ts'
import type { Scenario } from '../lib/scenario.ts'
import { round } from '../lib/stats.ts'

// C11: 100 万回の固定確率試行は 1 秒以内（PRD §10 の目標）。
// ここで測れるのは Bun（メインスレッド）での値で、ブラウザの Web Worker ではない。
// 発表端末のブラウザでの実測は PRD §13.3 の担当で、この結果を代用しない。

const N = 1_000_000
const RUNS = 10

function run() {
  for (const [prng, make] of Object.entries(PRNGS)) {
    const elapsedMs: number[] = []
    for (let i = 0; i < RUNS; i++) {
      const start = performance.now()
      runFixed({ p: 0.1, n: N, rng: make(42 + i) })
      elapsedMs.push(performance.now() - start)
    }
    elapsedMs.sort((a, b) => a - b)
    rec('C11', 'obs', { prng, N, runs: RUNS, store: 'Uint8Array' }, {
      minMs: round(elapsedMs[0], 2),
      medianMs: round(elapsedMs[RUNS / 2], 2),
      maxMs: round(elapsedMs[RUNS - 1], 2),
    })
  }
}

export const scenario: Scenario = { ids: ['C11'], title: '100 万回の所要時間（Bun）', run }
