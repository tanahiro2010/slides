import { beta, fromMeanConcentration } from '../lib/beta.ts'
import { countFixed } from '../lib/engine.ts'
import { rec } from '../lib/evidence.ts'
import { mulberry32 } from '../lib/prng.ts'
import type { Scenario } from '../lib/scenario.ts'
import { round, standardError, stdDev } from '../lib/stats.ts'

// C8: 試行ごとに p を引き直す方式では、推定の不確実性が集計に出ない（PRD §6.2）。
//     階層方式（モデルごとに p を 1 回引き、その p で n 回試行する）と比べる。
//     階層方式の p̂ の分散の理論値: Var(P) + E[P(1−P)]/n
// S1: PRD が決めていない「1 モデルあたりの試行回数 n」で、見える広がりがどう変わるか。

const MU = 0.1
const MODELS = 1_000
const TRIALS_PER_MODEL = 10_000
const CONCENTRATIONS = [20, 200]
const TRIAL_COUNTS_FOR_S1 = [10, 100, 1_000, 10_000, 100_000]
const SEED = 7

/** 階層: モデルごとに p を 1 回だけ引く。返り値はモデルごとの p̂ */
function hierarchical(kappa: number, n: number, seed: number): number[] {
  const { alpha, beta: b } = fromMeanConcentration(MU, kappa)
  const rng = mulberry32(seed)
  return Array.from({ length: MODELS }, () => countFixed(beta(alpha, b, rng), n, rng) / n)
}

/** 試行ごとに p を引き直す。返り値は実行ごとの p̂ */
function perTrialResample(kappa: number, n: number, seed: number): number[] {
  const { alpha, beta: b } = fromMeanConcentration(MU, kappa)
  const rng = mulberry32(seed)
  return Array.from({ length: MODELS }, () => {
    let events = 0
    for (let i = 0; i < n; i++) if (rng() < beta(alpha, b, rng)) events++
    return events / n
  })
}

function run() {
  const n = TRIALS_PER_MODEL
  for (const kappa of CONCENTRATIONS) {
    const varP = (MU * (1 - MU)) / (kappa + 1)
    const meanWithinVar = ((MU * (1 - MU) * kappa) / (kappa + 1)) / n
    rec('C8', 'obs', { model: 'hierarchical', kappa, models: MODELS, nPerModel: n }, {
      sdOfPhatAcrossModels: round(stdDev(hierarchical(kappa, n, SEED))),
      theory: round(Math.sqrt(varP + meanWithinVar)),
    })
    rec('C8', 'control', { model: 'per-trial-resample', kappa, runs: MODELS, N: n }, {
      sdOfPhat: round(stdDev(perTrialResample(kappa, n, SEED))),
      fixedModelSE: round(standardError(MU, n)),
    })
  }

  const kappa = 20
  for (const trials of TRIAL_COUNTS_FOR_S1) {
    rec('S1', 'obs', { kappa, models: MODELS, nPerModel: trials }, {
      sdOfPhat: round(stdDev(hierarchical(kappa, trials, SEED + 4))),
      asymptoteSD: round(Math.sqrt((MU * (1 - MU)) / (kappa + 1))),
    })
  }
}

export const scenario: Scenario = { ids: ['C8', 'S1'], title: '階層サンプリングと試行ごとの引き直し', run }
