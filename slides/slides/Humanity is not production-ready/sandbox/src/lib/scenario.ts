/** 検証シナリオの型。1 ファイル = 1 つ以上の主張（claims.md の ID）に対応する。 */
export type Scenario = {
  /** このシナリオが扱う claims.md の ID。`bun run verify C5` のような絞り込みに使う */
  ids: string[]
  title: string
  run: () => void
}

/**
 * 独立再現用。Seed の範囲をずらして同じ測定をやり直す（verify-judge の「独立に再現する」）。
 * 例: `SEED_OFFSET=500000 bun run verify`
 */
export const SEED_OFFSET = Number(process.env.SEED_OFFSET ?? 0)
