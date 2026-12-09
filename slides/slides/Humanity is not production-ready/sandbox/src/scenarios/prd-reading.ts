import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { rec } from '../lib/evidence.ts'
import type { Scenario } from '../lib/scenario.ts'
import { round } from '../lib/stats.ts'

// PRD.md を機械的に読んで確かめるもの。
// D1: §11.3 の時間配分は合計 5 分（300 秒）か。
// D2: §12 のナレーション引用は、割り当て時間に収まる分量か。
//     話す速さ（1 秒あたり 4〜6 字）は出典のない仮定。結論は範囲で書く。

const PRD_PATH = fileURLToPath(new URL('../../../PRD.md', import.meta.url))
const TOTAL_TALK_SEC = 300
const DEMO_SEC = 100 // §11.3 の「Unlimited Future Works」（ライブデモ込み）
const SLOW_CHARS_PER_SEC = 4
const FAST_CHARS_PER_SEC = 6

const prd = readFileSync(PRD_PATH, 'utf8')

function readTimeBudget() {
  const section = prd.split('### 11.3 Narrative Structure')[1].split('### 12')[0]
  const rows = [...section.matchAll(/^\|\s*([^|]+?)\s*\|[^|]*\|\s*(\d+)秒\s*\|/gm)].map((m) => ({
    section: m[1],
    sec: Number(m[2]),
  }))
  rec('D1', 'obs', { source: 'PRD §11.3' }, { rows, totalSec: rows.reduce((sum, r) => sum + r.sec, 0) })
}

/** 「想定するナレーション」の直後にある引用ブロックを、見出しごとに数える */
function readNarrations() {
  const lines = prd.split('\n')
  let heading = ''
  const found: { heading: string; chars: number; lines: number }[] = []

  for (let i = 0; i < lines.length; i++) {
    if (/^#{2,4} /.test(lines[i])) heading = lines[i].replace(/^#+ /, '')
    if (!lines[i].startsWith('想定するナレーション')) continue

    let j = i + 1
    while (lines[j] === '') j++
    let chars = 0
    let spoken = 0
    for (; lines[j]?.startsWith('>'); j++) {
      const text = lines[j].replace(/^>\s?/, '').replace(/\s/g, '')
      chars += text.length
      if (text) spoken++
    }
    found.push({ heading, chars, lines: spoken })
  }

  const seconds = (chars: number) => ({
    atFastPace: round(chars / FAST_CHARS_PER_SEC, 1),
    atSlowPace: round(chars / SLOW_CHARS_PER_SEC, 1),
  })
  const assumption = `1秒あたり${SLOW_CHARS_PER_SEC}〜${FAST_CHARS_PER_SEC}字（出典なし・私の仮定）`
  rec('D2', 'obs', { source: 'PRD §12 のナレーション引用', assumption }, found.map((f) => ({ ...f, ...seconds(f.chars) })))

  const total = found.reduce((sum, f) => sum + f.chars, 0)
  rec('D2', 'obs', { what: 'ナレーション全体' }, { chars: total, ...seconds(total), budgetSecExcludingDemo: TOTAL_TALK_SEC - DEMO_SEC })
}

function run() {
  readTimeBudget()
  readNarrations()
}

export const scenario: Scenario = { ids: ['D1', 'D2'], title: 'PRD の時間配分とナレーション分量', run }
