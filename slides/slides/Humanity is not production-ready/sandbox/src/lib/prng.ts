export type Rng = () => number

// [0, 1) を返す 32bit PRNG。同じ Seed でも実装が違えば別の列になる（claims.md C10）。

export function mulberry32(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function splitmix32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x9e3779b9) >>> 0
    let z = a
    z = Math.imul(z ^ (z >>> 16), 0x85ebca6b)
    z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35)
    return (z ^ (z >>> 16)) >>> 0
  }
}

const rotl = (x: number, k: number) => (x << k) | (x >>> (32 - k))

export function xoshiro128ss(seed: number): Rng {
  const sm = splitmix32(seed)
  let s0 = sm() | 0
  let s1 = sm() | 0
  let s2 = sm() | 0
  let s3 = sm() | 0
  return () => {
    const result = Math.imul(rotl(Math.imul(s1, 5), 7), 9) >>> 0
    const t = s1 << 9
    s2 ^= s0
    s3 ^= s1
    s1 ^= s2
    s0 ^= s3
    s2 ^= t
    s3 = rotl(s3, 11)
    return result / 4294967296
  }
}

/** 境界値だけを返す偽 PRNG。`<` と `<=` の取り違えを炙り出す対照（C1）。 */
export function boundaryRng(): Rng {
  const values = [0, 1 - 2 ** -32]
  let i = 0
  return () => values[i++ % values.length]
}

/** 検証に使う PRNG。片方の癖を結論にしないよう、必要な測定は両方で回す。 */
export const PRNGS: Record<string, (seed: number) => Rng> = { mulberry32, xoshiro128ss }
