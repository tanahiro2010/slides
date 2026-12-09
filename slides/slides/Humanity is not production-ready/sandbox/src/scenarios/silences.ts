import { beta } from '../lib/beta.ts'
import { rec } from '../lib/evidence.ts'
import { mulberry32 } from '../lib/prng.ts'
import type { Scenario } from '../lib/scenario.ts'
import { round } from '../lib/stats.ts'

// PRD が書いていないこと（claims.md「沈黙」）のうち、コードで試せるもの。
// S2: 平均が 0 または 1 の Beta（α=0 または β=0）を渡すとどうなるか。
// S4: 対象期間の確率を年率に直すといくつか。PRD は「自動変換しない」とだけ書いている。

const SEED = 42
const SAMPLES = 5
const DEGENERATE_PARAMS: [alpha: number, beta: number][] = [[0, 10], [10, 0], [0, 0]]
const HORIZONS: [total: number, years: number][] = [[0.1, 10], [0.25, 10], [0.01, 10]]

/** 別実装（CPython の random.betavariate）に同じ入力を渡す。対照として使う */
function cpythonBeta(alpha: number, b: number): string {
  const code = [
    'import random',
    'try:',
    `    print(random.Random(${SEED}).betavariate(${alpha}, ${b}))`,
    'except Exception as e:',
    '    print(type(e).__name__, e)',
  ].join('\n')
  return Bun.spawnSync(['python3', '-I', '-c', code]).stdout.toString().trim()
}

function run() {
  for (const [alpha, b] of DEGENERATE_PARAMS) {
    const rng = mulberry32(SEED)
    const samples = Array.from({ length: SAMPLES }, () => beta(alpha, b, rng))
    rec('S2', 'obs', { impl: 'sandbox/src/lib/beta.ts', alpha, beta: b }, {
      samples: samples.map((v) => (Number.isNaN(v) ? 'NaN' : v)),
    })
  }
  for (const [alpha, b] of DEGENERATE_PARAMS) {
    rec('S2', 'control', { impl: 'cpython random.betavariate', alpha, beta: b }, { stdout: cpythonBeta(alpha, b) })
  }

  for (const [total, years] of HORIZONS) {
    rec('S4', 'obs', { totalProbability: total, horizonYears: years }, {
      annualEquivalent: round(1 - Math.pow(1 - total, 1 / years), 5),
    })
  }
}

export const scenario: Scenario = { ids: ['S2', 'S4'], title: '仕様の沈黙（Beta の端点・年率換算）', run }
