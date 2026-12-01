import { describe, expect, test } from 'claude-code/testing'

import { bandOf, segmentWidth } from './band'
import { parseState } from './state'
import { isRevuePrompt, isRevueSkill, isStatePath, newestSince, statePathIn } from './track'

// The example in skills/revue/references/saved-review.md, with a queued question added.
const SAVED = `# Revue: Room booking
Stage: 4

## Goals and success
- [x] CH7 What is your first guess at why it failed?
- [>] C2 How will you know it worked?
- [ ] C6 Which goal wins when speed and detail pull apart?
- [~] C9 Who can see other people's bookings?
- [-] C-H03 Dropped: answered under C2
`

function bandFor(text: string, isWorking = false) {
  const review = parseState(text)
  if (review === null) throw new Error('unreadable state')
  return bandOf({ kind: 'review', review }, isWorking)
}

const atStage = (stage: string, lines = '', isWorking = false) =>
  bandFor(`Stage: ${stage}\n\n## Intake\n${lines}`, isWorking)

describe('parseState', () => {
  test('reads the stage, each marker and the group', async () => {
    expect(parseState(SAVED)).toEqual({
      stage: 4,
      questions: ['closed', 'asked', 'queued', 'parked', 'dropped'].map(mark => ({ mark, group: 'Goals and success' })),
    })
  })

  test('reads done, Windows line ends and an uppercase X', async () => {
    expect(parseState('Stage: done\r\n- [X] C1 Why?\r\n')).toEqual({ stage: 'done', questions: [{ mark: 'closed', group: '' }] })
  })

  test('refuses a file with no valid stage or an unknown marker', async () => {
    for (const text of ['', '# Revue: x', 'Stage: 0', 'Stage: 11', 'Stage: four', 'Stage: 4\n- [?] C1 Why?', 'Stage: 4\n- [] C1']) {
      expect(parseState(text)).toBeNull()
    }
  })
})

describe('bandOf', () => {
  test('counts leave out dropped questions and keep parked ones apart', async () => {
    expect(bandFor(SAVED)).toEqual({
      head: 'Revue · stage 4 of 10, Clarify · your turn',
      segments: ['done', 'done', 'done', 'current', 'ahead', 'ahead', 'ahead', 'ahead', 'ahead', 'ahead'],
      detail: '1 of about 4 answered · 2 to go · 1 parked · Goals and success',
    })
  })

  test('says working while a turn runs', async () => {
    expect(bandFor(SAVED, true).head).toBe('Revue · stage 4 of 10, Clarify · working')
  })

  test('claims your turn only when a question is waiting, or the read-back is', async () => {
    expect(atStage('3', '- [x] C1 a\n').head).toBe('Revue · stage 3 of 10, Inventory')
    expect(atStage('4', '- [>] C2 b\n').head).toBe('Revue · stage 4 of 10, Clarify · your turn')
    expect(atStage('5').head).toBe('Revue · stage 5 of 10, Read-back · your turn')
    expect(atStage('7').head).toBe('Revue · stage 7 of 10, Laws and guidelines')
    expect(atStage('7', '', true).head).toBe('Revue · stage 7 of 10, Laws and guidelines · working')
  })

  test('says what each stage still needs from the person', async () => {
    const closed = '- [x] C1 a\n'
    const open = '- [>] C2 b\n- [ ] C3 c\n'
    expect(atStage('1').detail).toBe('No questions yet')
    expect(atStage('2', closed + open).detail).toBe('Intake · 1 of 3 answered · 2 to go')
    expect(atStage('3').detail).toBe('Reading the design')
    expect(atStage('3', closed).detail).toBe('1 answered so far')
    expect(atStage('3', closed + open).detail).toBe('1 of about 3 answered · 2 to go · Intake')
    expect(atStage('5', closed).detail).toBe('Check the read-back')
    expect(atStage('7', '- [~] C4 d\n').detail).toBe('No questions in this stage · 1 parked')
    expect(atStage('9', closed + '- [>] C2 b\n').detail).toBe('1 follow-up question to go')
    expect(atStage('9', closed).detail).toBe('No follow-up questions waiting')
    expect(atStage('10', closed).detail).toBe('Writing the report · no more questions')
  })

  test('a finished review fills the bar in its own muted state and takes no turn', async () => {
    const band = atStage('done', '- [x] C1 a\n')
    expect(band.head).toBe('Revue · complete')
    expect(band.segments).toEqual(Array(10).fill('finished'))
    expect(band.detail).toBe('1 of 1 question answered · report written')
  })

  test('never shows counts for a file it could not read', async () => {
    expect(bandOf({ kind: 'unavailable' }, false)).toEqual({
      head: 'Revue · progress unavailable',
      segments: [],
      detail: 'Could not read state.md',
    })
  })

  test('drops the bar when ten segments cannot fit', async () => {
    expect(segmentWidth(19)).toBe(0)
    expect(segmentWidth(20)).toBe(2)
    expect(segmentWidth(200)).toBe(6)
  })
})

describe('track', () => {
  test('knows the revue skill and command, and no other', async () => {
    for (const name of ['revue', 'revue:revue']) expect(isRevueSkill(name)).toBe(true)
    for (const name of ['review', 'revue:review', 'review:revue', 'revue-progress']) expect(isRevueSkill(name)).toBe(false)
    for (const text of ['/revue', '/revue:revue resume']) expect(isRevuePrompt(text)).toBe(true)
    for (const text of ['/revue-progress', 'run /revue', 'revue this']) expect(isRevuePrompt(text)).toBe(false)
  })

  test('finds a saved review in a path or a command', async () => {
    expect(isStatePath('/Users/a/My Project/.revue/booking/state.md')).toBe(true)
    expect(isStatePath('.revue/booking/answers.md')).toBe(false)
    expect(statePathIn("cat > .revue/booking/state.md <<'EOF'")).toBe('.revue/booking/state.md')
    expect(statePathIn('cat /tmp/x/.revue/booking/state.md')).toBe('/tmp/x/.revue/booking/state.md')
    expect(statePathIn('ls .revue/*/state.md')).toBeNull()
  })

  test('follows the newest write since revue started, never an older file', async () => {
    const files = [
      { path: 'old', mtimeMs: 50 },
      { path: 'new', mtimeMs: 200 },
      { path: 'mid', mtimeMs: 150 },
    ]
    expect(newestSince(files, 100)?.path).toBe('new')
    expect(newestSince(files, 300)).toBeNull()
  })
})
