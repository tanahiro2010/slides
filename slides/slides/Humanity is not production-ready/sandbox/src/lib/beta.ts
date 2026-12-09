import type { Rng } from './prng.ts'

// 検証用の素朴な Beta サンプラー（Marsaglia–Tsang の Gamma から作る）。
// 引数の検証はあえて入れない。S2（端点）で「素朴な実装が何を返すか」を見るため。

function normal(rng: Rng): number {
  const u1 = 1 - rng()
  const u2 = rng()
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
}

export function gamma(alpha: number, rng: Rng): number {
  if (alpha < 1) return gamma(alpha + 1, rng) * Math.pow(rng(), 1 / alpha)
  const d = alpha - 1 / 3
  const c = 1 / Math.sqrt(9 * d)
  for (;;) {
    let x: number
    let v: number
    do {
      x = normal(rng)
      v = 1 + c * x
    } while (v <= 0)
    v = v * v * v
    const u = rng()
    if (u < 1 - 0.0331 * x ** 4) return d * v
    if (Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v
  }
}

export function beta(alpha: number, b: number, rng: Rng): number {
  const x = gamma(alpha, rng)
  const y = gamma(b, rng)
  return x / (x + y)
}

/** PRD §6.2: α = μκ, β = (1−μ)κ */
export const fromMeanConcentration = (mu: number, kappa: number) => ({
  alpha: mu * kappa,
  beta: (1 - mu) * kappa,
})
