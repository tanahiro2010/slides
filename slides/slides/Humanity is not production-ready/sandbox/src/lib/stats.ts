// 統計の小さな道具。検証コードを読みやすくするためだけに切り出している。

export const mean = (xs: number[]) => xs.reduce((sum, x) => sum + x, 0) / xs.length

/** 標本標準偏差（n−1 で割る） */
export function stdDev(xs: number[]): number {
  const m = mean(xs)
  return Math.sqrt(xs.reduce((sum, x) => sum + (x - m) ** 2, 0) / (xs.length - 1))
}

/** 昇順に並んだ配列から分位点を取る */
export const quantile = (sorted: number[], q: number) => sorted[Math.floor(q * (sorted.length - 1))]

export const round = (x: number, digits = 6) => Math.round(x * 10 ** digits) / 10 ** digits

/** 固定確率モデルの標準誤差 SE = √(p(1−p)/N)（PRD §6.3） */
export const standardError = (p: number, n: number) => Math.sqrt((p * (1 - p)) / n)

/** 誤差関数（Abramowitz–Stegun 7.1.26。誤差 1.5e-7 程度） */
export function erf(x: number): number {
  const t = 1 / (1 + 0.3275911 * Math.abs(x))
  const poly = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t
  const y = 1 - poly * Math.exp(-x * x)
  return x >= 0 ? y : -y
}

export const normalCdf = (z: number) => 0.5 * (1 + erf(z / Math.SQRT2))

/** 正規分布で |Z| ≤ k になる確率。「±k SE に入る割合」の理論値 */
export const probWithin = (k: number) => erf(k / Math.SQRT2)
