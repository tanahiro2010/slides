import { beta, fromMeanConcentration } from '../lib/beta.ts'
import { rec } from '../lib/evidence.ts'
import { mulberry32 } from '../lib/prng.ts'
import type { Scenario } from '../lib/scenario.ts'
import { mean, quantile, round, stdDev } from '../lib/stats.ts'

// C7a: Beta(μκ, (1−μ)κ) の平均は μ になる（PRD §6.2）。対照: α と β を逆にすると平均は 1−μ。
// C7b: κ が大きいほど分布は平均付近に集まる。理論の標準偏差は √(μ(1−μ)/(κ+1))。

const MU = 0.1
const CONCENTRATIONS = [20, 50, 200]
const SAMPLES = 100_000
const SEED = 42

function run() {
  for (const kappa of CONCENTRATIONS) {
    const { alpha, beta: b } = fromMeanConcentration(MU, kappa)
    const rng = mulberry32(SEED)
    const ps = Array.from({ length: SAMPLES }, () => beta(alpha, b, rng)).sort((x, y) => x - y)

    rec('C7', 'obs', { mu: MU, kappa, alpha, beta: b, samples: SAMPLES }, {
      mean: round(mean(ps), 5),
      sd: round(stdDev(ps), 5),
      theorySD: round(Math.sqrt((MU * (1 - MU)) / (kappa + 1)), 5),
      p05: round(quantile(ps, 0.05), 4),
      p50: round(quantile(ps, 0.5), 4),
      p95: round(quantile(ps, 0.95), 4),
    })
  }

  const { alpha, beta: b } = fromMeanConcentration(MU, 50)
  const rng = mulberry32(SEED)
  const swapped = Array.from({ length: SAMPLES }, () => beta(b, alpha, rng))
  rec('C7', 'control', { alpha: b, beta: alpha, note: 'α と β を逆にした' }, { mean: round(mean(swapped), 5) })
}

export const scenario: Scenario = { ids: ['C7'], title: 'Beta 分布の平均と集中度', run }
