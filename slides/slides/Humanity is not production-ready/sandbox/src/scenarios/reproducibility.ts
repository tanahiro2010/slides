import { countFixed, runFixed, runFixedReseedPerChunk, sha16, sum } from '../lib/engine.ts'
import { rec } from '../lib/evidence.ts'
import { mulberry32, PRNGS, xoshiro128ss } from '../lib/prng.ts'
import type { Scenario } from '../lib/scenario.ts'

// C2:  同一 Seed・同一設定なら同一結果（PRD §10）
// C3:  進捗通知のチャンク幅を変えても結果は同じ（PRD §9.4）
// C10: ただし「同一実装」の中だけ。PRNG が違えば同じ Seed でも結果は変わる
//
// 「同じ」は結果配列の SHA-256 で示す（件数が同じだけでは同一性の証拠にならない）。

const N = 1_000_000
const P = 0.1
const SEED = 42
const CHUNK_SIZES = [1, 1_000, 65_536, N]
const BUGGY_CHUNK_SIZES = [1_000, 65_536]

function run() {
  const base = { p: P, n: N }

  for (const [prng, make] of Object.entries(PRNGS)) {
    const first = runFixed({ ...base, rng: make(SEED) })
    const second = runFixed({ ...base, rng: make(SEED) })
    const otherSeed = runFixed({ ...base, rng: make(SEED + 1) })
    const reference = sha16(first)

    rec('C2', 'obs', { prng, seed: SEED, N, p: P }, {
      run1: [sum(first), reference],
      run2: [sum(second), sha16(second)],
      same: reference === sha16(second),
    })
    rec('C2', 'control', { prng, seed: SEED + 1, N, p: P }, {
      run: [sum(otherSeed), sha16(otherSeed)],
      differsFromSeed42: reference !== sha16(otherSeed),
    })

    // C3: チャンク幅を変えても、乱数列を 1 本で使い続ければ結果は変わらない
    const byChunk: Record<string, string> = {}
    for (const chunk of CHUNK_SIZES) {
      byChunk[chunk] = sha16(runFixed({ ...base, rng: make(SEED), chunk }))
    }
    rec('C3', 'obs', { prng, seed: SEED, N, p: P }, {
      reference,
      byChunk,
      allEqual: Object.values(byChunk).every((hash) => hash === reference),
    })

    // C3 対照: チャンクごとに再シードするバグ実装。差が出なければテストに検出力がない
    const buggy: Record<string, string> = {}
    for (const chunk of BUGGY_CHUNK_SIZES) {
      buggy[chunk] = sha16(runFixedReseedPerChunk({ ...base, seed: SEED, chunk, makeRng: make }))
    }
    rec('C3', 'control', { prng, variant: 'reseed-per-chunk' }, {
      reference,
      byChunk: buggy,
      anyEqualToReference: Object.values(buggy).includes(reference),
    })
  }

  // C10: Seed 42 でも PRNG が違えば p̂ は違う
  const a = sum(runFixed({ ...base, rng: mulberry32(SEED) }))
  const b = sum(runFixed({ ...base, rng: xoshiro128ss(SEED) }))
  rec('C10', 'obs', { seed: SEED, N, p: P }, {
    mulberry32: { events: a, phat: a / N },
    xoshiro128ss: { events: b, phat: b / N },
    same: a === b,
  })
  rec('C10', 'control', { seed: SEED, N, p: P }, {
    mulberry32_again: sum(runFixed({ ...base, rng: mulberry32(SEED) })) === a,
  })

  // 後続の測定は countFixed（配列なし）を使うので、runFixed と同じ結果になることを確認しておく
  rec('C2', 'control', { what: 'countFixed と runFixed が一致する' }, {
    equal: countFixed(P, N, mulberry32(SEED)) === a,
  })
}

export const scenario: Scenario = { ids: ['C2', 'C3', 'C10'], title: '再現性（Seed・チャンク幅・PRNG）', run }
