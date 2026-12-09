import os from 'node:os'
import { startRun } from './lib/evidence.ts'
import { SEED_OFFSET, type Scenario } from './lib/scenario.ts'
import { scenario as boundaries } from './scenarios/boundaries.ts'
import { scenario as reproducibility } from './scenarios/reproducibility.ts'
import { scenario as standardError } from './scenarios/standard-error.ts'
import { scenario as convergence } from './scenarios/convergence.ts'
import { scenario as betaDistribution } from './scenarios/beta-distribution.ts'
import { scenario as hierarchicalSampling } from './scenarios/hierarchical-sampling.ts'
import { scenario as precisionVsAccuracy } from './scenarios/precision-vs-accuracy.ts'
import { scenario as performance } from './scenarios/performance.ts'
import { scenario as silences } from './scenarios/silences.ts'
import { scenario as prdReading } from './scenarios/prd-reading.ts'

// 使い方:
//   bun run verify          全シナリオを実行する
//   bun run verify C5       claims.md の ID で絞り込む（C1 は C1a・C1b に合い、C10 には合わない）
//
// 各シナリオは claims.md の主張に 1 対 1 で対応する。観測はすべて data/ に JSONL で残る。

const scenarios: Scenario[] = [
  boundaries,
  reproducibility,
  standardError,
  convergence,
  betaDistribution,
  hierarchicalSampling,
  precisionVsAccuracy,
  performance,
  silences,
  prdReading,
]

// 'C1' は C1a / C1b には合うが、C10 / C11 には合わない（直後が数字なら別の ID）
const matches = (id: string, filter: string) =>
  id.startsWith(filter) && !/\d/.test(id[filter.length] ?? '')

const filter = process.argv[2]
const selected = scenarios.filter((s) => !filter || s.ids.some((id) => matches(id, filter)))

startRun({
  seedOffset: SEED_OFFSET,
  runtime: `bun ${Bun.version}`,
  platform: `${process.platform}/${process.arch}`,
  cpu: os.cpus()[0]?.model,
  date: new Date().toISOString(),
})

for (const scenario of selected) {
  console.log(`\n# ${scenario.ids.join(', ')}  ${scenario.title}`)
  scenario.run()
}
