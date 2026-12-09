import { countFixed } from '../lib/engine.ts'
import { rec } from '../lib/evidence.ts'
import { mulberry32 } from '../lib/prng.ts'
import { SEED_OFFSET, type Scenario } from '../lib/scenario.ts'
import { round } from '../lib/stats.ts'

// C9: 試行回数を増やしても、入力確率の妥当性は改善されない（PRD §6.3, §12.5）。
//     現実の確率を 0.25、シミュレーターへの入力（仮定）を 0.10 とする。
//     N を増やすと p̂ の 95% 区間は細くなるが、現実の 0.25 は区間に入ってこない。
//     対照: 仮定を現実と同じ 0.25 にすると、区間は約 95% の確率で現実を含む。

const REALITY = 0.25
const ASSUMED = 0.1
const SAMPLE_SIZES = [10, 100, 1_000, 10_000, 100_000, 1_000_000]
const Z_95 = 1.96
const CONTROL_SEED_SHIFT = 100_000 // 本測定と対照で、同じ Seed を使い回さないための差

/** 実測 p̂ から作る 95% 信頼区間（Wald）が現実を含むか */
const ciContainsReality = (phat: number, n: number) =>
  Math.abs(phat - REALITY) <= Z_95 * Math.sqrt((phat * (1 - phat)) / n)

function run() {
  for (const n of SAMPLE_SIZES) {
    const seeds = n >= 1_000_000 ? 300 : 1_000 // 100 万回は重いので Seed 数を減らす
    let containedAssumed = 0
    let containedControl = 0
    for (let seed = 1; seed <= seeds; seed++) {
      const s = seed + SEED_OFFSET
      if (ciContainsReality(countFixed(ASSUMED, n, mulberry32(s)) / n, n)) containedAssumed++
      if (ciContainsReality(countFixed(REALITY, n, mulberry32(s + CONTROL_SEED_SHIFT)) / n, n)) containedControl++
    }
    rec('C9', 'obs', { assumedP: ASSUMED, realityP: REALITY, N: n, seeds }, {
      ciContainsReality: round(containedAssumed / seeds, 3),
    })
    rec('C9', 'control', { assumedP: REALITY, realityP: REALITY, N: n, seeds }, {
      ciContainsReality: round(containedControl / seeds, 3),
    })
  }
}

export const scenario: Scenario = { ids: ['C9'], title: '計算の精度と予測の妥当性', run }
