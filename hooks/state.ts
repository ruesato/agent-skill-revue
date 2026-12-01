import type { Mark, Question, Review, Stage } from '../types'

// The markers of skills/revue/references/saved-review.md.
const MARKS: Readonly<Record<string, Mark>> = {
  ' ': 'queued',
  '>': 'asked',
  x: 'closed',
  X: 'closed',
  '~': 'parked',
  '-': 'dropped',
}

function stageOf(text: string): Stage | null {
  if (text === 'done') return 'done'
  return /^([1-9]|10)$/.test(text) ? (Number(text) as Stage) : null
}

// A state.md as a review, or null when it has no valid stage line or a marker we don't know:
// a count that silently skips a line would be wrong.
export function parseState(text: string): Review | null {
  let stage: Stage | null = null
  let group = ''
  const questions: Question[] = []

  for (const line of text.split(/\r?\n/)) {
    const stageLine = /^Stage:\s*(\S+)\s*$/.exec(line)
    const heading = /^##\s+(.+?)\s*$/.exec(line)
    const item = /^\s*[-*]\s+\[(.?)\]/.exec(line)

    if (stageLine) {
      stage = stageOf(stageLine[1] ?? '')
    } else if (heading) {
      group = heading[1] ?? ''
    } else if (item) {
      const mark = MARKS[item[1] ?? '']
      if (mark === undefined) return null
      questions.push({ mark, group })
    }
  }

  return stage === null ? null : { stage, questions }
}
