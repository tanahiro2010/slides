import { countFixed } from '../lib/engine.ts'
import { rec } from '../lib/evidence.ts'
import { mulberry32 } from '../lib/prng.ts'
import { SEED_OFFSET, type Scenario } from '../lib/scenario.ts'
import { round, standardError, stdDev } from '../lib/stats.ts'

// C4: 標準誤差は √(p(1−p)/N)（PRD §6.3）
// 多数の Seed で p̂ を取り、そのばらつき（標準偏差）が理論値と合うかを見る。
//
// 対照: 誤った式 √(p/N)。p=0.1 だと (1−p)=0.9 の違いで、理論値との比が 0.95 ほどにしかならず、
// ±5% の許容では見分けられない。そこで p=0.5 も測る（ここで初めて誤った式が 0.71 まで離れる）。

const PROBABILITIES = [0.1, 0.5]
const SAMPLE_SIZES = [1_000, 10_000, 100_000]
const SEEDS = 2_000

function run() {
  for (const p of PROBABILITIES) {
    for (const n of SAMPLE_SIZES) {
      const phats: number[] = []
      for (let seed = 1; seed <= SEEDS; seed++) {
        phats.push(countFixed(p, n, mulberry32(seed + SEED_OFFSET)) / n)
      }
      const empirical = stdDev(phats)
      const prd = standardError(p, n)
      const wrong = Math.sqrt(p / n)

      rec('C4', 'obs', { p, N: n, seeds: SEEDS }, {
        empiricalSD: round(empirical),
        prdSE: round(prd),
        ratio: round(empirical / prd, 4),
      })
      rec('C4', 'control', { p, N: n, formula: 'sqrt(p/N)' }, {
        wrongSE: round(wrong),
        ratio: round(empirical / wrong, 4),
      })
    }
  }
}

export const scenario: Scenario = { ids: ['C4'], title: '標準誤差の式', run }
