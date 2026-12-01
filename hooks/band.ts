import type { Mark, Review, Stage, View } from '../types'

// The stages of skills/revue/references/flow.md, in order.
export const STAGES = [
  'Intake',
  'Context',
  'Inventory',
  'Clarify',
  'Read-back',
  'Heuristic evaluation',
  'Laws and guidelines',
  'Measurable checks',
  'Follow-up',
  'Report',
] as const

export type Segment = 'done' | 'current' | 'ahead' | 'finished'

export type Band = { head: string; segments: Segment[]; detail: string }

type Counts = Record<Exclude<Mark, 'dropped'>, number> & { total: number }

function countsOf(review: Review): Counts {
  const counts: Counts = { queued: 0, asked: 0, closed: 0, parked: 0, total: 0 }
  for (const { mark } of review.questions) {
    if (mark === 'dropped') continue
    counts[mark] += 1
    counts.total += 1
  }
  return counts
}

function questions(n: number): string {
  return n === 1 ? 'question' : 'questions'
}

// The group the next reply belongs to: the first question asked, else the first queued.
function groupOf(review: Review): string {
  const find = (mark: Mark) => review.questions.find(q => q.mark === mark)
  return (find('asked') ?? find('queued'))?.group ?? ''
}

// "18 of 42 answered · 23 to go · 1 parked", leaving off the parts that are zero.
function tally({ closed, asked, queued, parked, total }: Counts, isTotalOpen: boolean, group: string): string {
  const toGo = asked + queued
  return [
    `${closed} of ${isTotalOpen ? 'about ' : ''}${total} answered`,
    toGo > 0 ? `${toGo} to go` : '',
    parked > 0 ? `${parked} parked` : '',
    toGo > 0 ? group : '',
  ]
    .filter(Boolean)
    .join(' · ')
}

function detailOf(review: Review): string {
  const counts = countsOf(review)
  const { stage } = review
  const toGo = counts.asked + counts.queued
  const parked = counts.parked > 0 ? ` · ${counts.parked} parked` : ''

  switch (stage) {
    case 'done':
      return `${counts.closed} of ${counts.total} ${questions(counts.total)} answered · report written`
    case 1:
    case 2:
      return counts.total === 0 ? 'No questions yet' : `Intake · ${tally(counts, false, '')}`
    case 3:
      if (counts.total === 0) return 'Reading the design'
      // With nothing open there is no total worth naming: more flows may add questions.
      return toGo === 0 ? `${counts.closed} answered so far${parked}` : tally(counts, true, groupOf(review))
    case 4:
      return tally(counts, true, groupOf(review))
    case 5:
      return `Check the read-back${parked}`
    case 6:
    case 7:
    case 8:
      return `No questions in this stage${parked}`
    case 9:
      return toGo === 0
        ? `No follow-up questions waiting${parked}`
        : `${toGo} follow-up ${questions(toGo)} to go${parked}`
    case 10:
      return 'Writing the report · no more questions'
  }
}

function segmentsOf(stage: Stage | 0): Segment[] {
  return STAGES.map((_, i) => {
    if (stage === 'done') return 'finished'
    if (i + 1 < stage) return 'done'
    return i + 1 === stage ? 'current' : 'ahead'
  })
}

// Whose move it is, or '' when the file can't say. An idle session is not the person's turn by
// itself: Claude may be waiting on a background agent, such as the blind first read.
function turnOf(review: Review, isWorking: boolean): string {
  if (isWorking) return 'working'
  return review.stage === 5 || review.questions.some(q => q.mark === 'asked') ? 'your turn' : ''
}

export function bandOf(view: Exclude<View, { kind: 'idle' }>, isWorking: boolean): Band {
  if (view.kind === 'starting') return { head: 'Revue · starting', segments: segmentsOf(0), detail: '' }
  if (view.kind === 'unavailable') {
    return { head: 'Revue · progress unavailable', segments: [], detail: 'Could not read state.md' }
  }

  const { stage } = view.review
  const turn = stage === 'done' ? '' : turnOf(view.review, isWorking)
  const head =
    stage === 'done'
      ? 'Revue · complete'
      : [`Revue · stage ${stage} of ${STAGES.length}, ${STAGES[stage - 1]}`, turn].filter(Boolean).join(' · ')
  return { head, segments: segmentsOf(stage), detail: detailOf(view.review) }
}

// Cells for each segment so that all of them fit in `columns`; 0 when there is no room for a bar.
export function segmentWidth(columns: number): number {
  const width = Math.min(6, Math.floor(columns / STAGES.length))
  return width >= 2 ? width : 0
}
