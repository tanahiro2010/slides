import { createHash } from 'node:crypto'
import type { Rng } from './prng.ts'

export type Compare = 'lt' | 'le'

/** 結果を TypedArray に詰める固定確率モデル（PRD §6.1, §9.4）。 */
export function runFixed(o: {
  p: number
  n: number
  rng: Rng
  chunk?: number
  cmp?: Compare
}): Uint8Array {
  const out = new Uint8Array(o.n)
  const chunk = o.chunk ?? o.n
  const le = o.cmp === 'le'
  for (let start = 0; start < o.n; start += chunk) {
    const end = Math.min(start + chunk, o.n)
    for (let i = start; i < end; i++) {
      const u = o.rng()
      out[i] = (le ? u <= o.p : u < o.p) ? 1 : 0
    }
  }
  return out
}

/** バグ版: チャンクごとに再シードする。進捗通知の都合で書きがちな実装（C3 の対照）。 */
export function runFixedReseedPerChunk(o: {
  p: number
  n: number
  seed: number
  chunk: number
  makeRng: (seed: number) => Rng
}): Uint8Array {
  const out = new Uint8Array(o.n)
  for (let start = 0, c = 0; start < o.n; start += o.chunk, c++) {
    const rng = o.makeRng(o.seed + c)
    const end = Math.min(start + o.chunk, o.n)
    for (let i = start; i < end; i++) out[i] = rng() < o.p ? 1 : 0
  }
  return out
}

/** 配列を作らずに数えるだけ。runFixed と同じ消費順（C2 で一致を確認する）。 */
export function countFixed(p: number, n: number, rng: Rng): number {
  let k = 0
  for (let i = 0; i < n; i++) if (rng() < p) k++
  return k
}

export const sum = (a: Uint8Array) => {
  let k = 0
  for (let i = 0; i < a.length; i++) k += a[i]
  return k
}

export const sha16 = (bytes: Uint8Array) =>
  createHash('sha256').update(bytes).digest('hex').slice(0, 16)
