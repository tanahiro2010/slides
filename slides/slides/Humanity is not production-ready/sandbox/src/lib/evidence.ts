import { createHash } from 'node:crypto'
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// 証跡レコーダ。全観測はここを通す（通らない観測は結論に使わない）。
// 出力: data/<EVIDENCE>.jsonl（既定 evidence.jsonl）。1 観測 = 1 行の JSON。data/ は .gitignore 済み。
const dir = fileURLToPath(new URL('../../data/', import.meta.url))
const file = dir + (process.env.EVIDENCE ?? 'evidence') + '.jsonl'
let seq = 0

export function startRun(env: unknown) {
  mkdirSync(dir, { recursive: true })
  writeFileSync(file, '')
  rec('env', 'obs', {}, env)
}

export function rec(
  claim: string,
  kind: 'obs' | 'control',
  params: unknown,
  result: unknown,
) {
  const line = {
    seq: ++seq,
    timestamp: new Date().toISOString(),
    claim,
    kind,
    params,
    result,
    resultSha256_16: createHash('sha256')
      .update(JSON.stringify(result))
      .digest('hex')
      .slice(0, 16),
  }
  appendFileSync(file, JSON.stringify(line) + '\n')
  const tag = kind === 'control' ? 'ctl' : 'obs'
  console.log(`[${String(line.seq).padStart(3, '0')}] ${claim.padEnd(4)} ${tag}  ${JSON.stringify(result)}`)
}
