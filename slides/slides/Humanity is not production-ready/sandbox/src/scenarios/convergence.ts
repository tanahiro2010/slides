import { countFixed } from '../lib/engine.ts'
import { rec } from '../lib/evidence.ts'
import { PRNGS } from '../lib/prng.ts'
import { SEED_OFFSET, type Scenario } from '../lib/scenario.ts'
import { mean, normalCdf, probWithin, round, standardError } from '../lib/stats.ts'

// C5: 大量試行は「統計的に許容される範囲」で入力確率に収束する（PRD §13.1）
//     「許容される範囲」を ±k·SE と置いたとき、実測の通過率が理論値と合うか。
//     対照: p に 0.001 の偏りを入れた生成器を、そのテストで落とせるか（テストの検出力）。
// C6: UI モックの「生存 90.02%」（PRD §8.2）は、p=10%・N=1e6 で起こりうる値か。
//
// PRNG ごとに回す。mulberry32 には実際に偏りが出たため、片方だけを結論にしない。

const P = 0.1
const N = 1_000_000
const SEEDS = 1_000
const TOLERANCE_IN_SE = 3
const INJECTED_BIAS = 0.001
const MOCK_SURVIVAL = 0.9002
const MOCK_MATCH_WIDTH = 0.0002

const SE = standardError(P, N)
const sampleMeanSE = SE / Math.sqrt(SEEDS)

const collectPhats = (make: (seed: number) => () => number, p: number) =>
  Array.from({ length: SEEDS }, (_, i) => countFixed(p, N, make(i + 1 + SEED_OFFSET)) / N)

const shareWithin = (phats: number[], k: number) =>
  phats.filter((x) => Math.abs(x - P) <= k * SE).length / SEEDS

function run() {
  for (const [prng, make] of Object.entries(PRNGS)) {
    const phats = collectPhats(make, P)

    rec('C5', 'obs', { prng, p: P, N, seeds: SEEDS }, {
      meanOfPhat: round(mean(phats)),
      biasInSE: round((mean(phats) - P) / sampleMeanSE, 2),
      within1SE: [round(shareWithin(phats, 1), 3), round(probWithin(1), 3)],
      within2SE: [round(shareWithin(phats, 2), 3), round(probWithin(2), 3)],
      within3SE: [round(shareWithin(phats, 3), 4), round(probWithin(3), 4)],
      note: '[実測, 理論]。biasInSE は Seed 平均の偏りを標準誤差の単位で表した値',
    })

    // 対照: 偏った生成器（p+0.001）は、3SE の基準でどれだけ落ちるか
    const biased = collectPhats(make, P + INJECTED_BIAS)
    const passRate = shareWithin(biased, TOLERANCE_IN_SE)
    const biasedSD = standardError(P + INJECTED_BIAS, N)
    const lower = (P - TOLERANCE_IN_SE * SE - (P + INJECTED_BIAS)) / biasedSD
    const upper = (P + TOLERANCE_IN_SE * SE - (P + INJECTED_BIAS)) / biasedSD
    rec('C5', 'control', { prng, trueP: P + INJECTED_BIAS, assumedP: P, N, seeds: SEEDS, k: TOLERANCE_IN_SE }, {
      passRate: round(passRate, 4),
      theoryPassRate: round(normalCdf(upper) - normalCdf(lower), 4),
      detectionPower: round(1 - passRate, 4),
    })

    // C6: モックの 90.02%（= p̂ が 9.98%）に近い値が、どのくらいの Seed で出るか。
    // 窓は生存率 90.02% ± 0.02%、つまり p̂ ∈ [0.0996, 0.1000]。平均 0.1 を中心にした窓ではない
    const lowerPhat = 1 - (MOCK_SURVIVAL + MOCK_MATCH_WIDTH)
    const upperPhat = 1 - (MOCK_SURVIVAL - MOCK_MATCH_WIDTH)
    const nearMock = phats.filter((x) => x >= lowerPhat && x <= upperPhat).length / SEEDS
    rec('C6', 'obs', { prng, mock: MOCK_SURVIVAL, p: P, N }, {
      SE: round(SE),
      z: round((MOCK_SURVIVAL - (1 - P)) / SE, 3),
      shareOfSeedsWithin0_0002: round(nearMock, 3),
      theoryShare: round(normalCdf((upperPhat - P) / SE) - normalCdf((lowerPhat - P) / SE), 3),
    })
  }
}

export const scenario: Scenario = { ids: ['C5', 'C6'], title: '収束の許容範囲と UI モックの数値', run }
