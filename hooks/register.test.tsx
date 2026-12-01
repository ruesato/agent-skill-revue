import type { On } from 'claude-code'
import { describe, expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

const PATH = '.revue/booking/state.md'
const STATE = `# Revue: Room booking
Stage: 4

## Goals
- [x] C1 a
- [>] C2 b
`

const FINISHED = STATE.replace('Stage: 4', 'Stage: done')

const BAND = {
  plugin: 'revue',
  component: 'AbovePrompt',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 6,
    bodyColumns: 80,
    scroll: { offset: 0, bodyRows: 6 },
    view: {},
  },
} as const

// A file system in memory beneath the mod, keyed by the path from `.revue/` on.
function world(on: On, stored: Record<string, unknown> = {}) {
  const files = new Map<string, { text: string; mtimeMs: number }>()
  const clock = mock.clock(on, { now: 1000 })
  mock.store(on, stored)
  const keyOf = (path: string) => path.slice(path.indexOf('.revue'))

  on('fs.list', () => {
    const names = [...new Set([...files.keys()].map(path => path.split('/')[1] ?? ''))]
    return { value: names.map(name => ({ name, kind: 'dir' as const, size: 0, mtimeMs: 0, isLink: false })) }
  })
  on('fs.stat', (_, e) => {
    const file = files.get(keyOf(e.path))
    if (file === undefined) throw new Error('ENOENT')
    return { value: { kind: 'file' as const, size: file.text.length, mtimeMs: file.mtimeMs, isLink: false } }
  })
  on('fs.read', (_, e) => {
    const file = files.get(keyOf(e.path))
    if (file === undefined) throw new Error('ENOENT')
    return { value: file.text }
  })
  // A Write saves; a Bash command saves whatever the test put in `script`.
  const script: { run?: () => void } = {}
  on('tool.call', (_, e) => {
    if (e.tool === 'Write') files.set(keyOf(String(e.file_path)), { text: String(e.content), mtimeMs: clock.now() })
    if (e.tool === 'Bash') script.run?.()
    return { result: {} }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.end', (_, e) => ({ sessionId: e.sessionId }))
  on('command.register', () => ({ value: { command: 'revue-progress' } }))
  on('prompt.submit', (_, e) => ({ text: e.text }))
  on('turn.complete', () => ({ text: '' }))
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>engine</Text>
  })

  return { files, clock, script }
}

const type = ($: Engine, text: string) => $.prompt.submit({ text, wait: false, origin: { kind: 'composer' } })

const toggle = ($: Engine) =>
  $.command.run({
    command: 'revue-progress',
    args: '',
    origin: { kind: 'composer' },
    presentation: { isFullscreen: false, columns: 80 },
  })

const save = async ($: Engine, clock: { advance: (ms: number) => Promise<void> }, text: string) => {
  await clock.advance(10)
  return $.tool.call({ tool: 'Write', file_path: `/work/${PATH}`, content: text })
}

async function shown($: Engine, surface: 'terminal' | 'desktop' = 'terminal') {
  const ui = await $.ui.mount({ ...BAND, surface })
  const texts = (await ui.findAll({ type: 'Text' })).map(t => t.text)
  await ui.unmount()
  return texts.join('\n')
}

const noteIn = (result: { context?: readonly string[] }) => result.context?.join(' ') ?? ''

describe('the band', () => {
  test('stays away until revue is in use', async ($, on) => {
    world(on)
    await $.tool.call({ tool: 'Write', file_path: '/work/notes.md', content: 'x' })
    await $.tool.call({ tool: 'Bash', command: 'ls .revue/*/state.md' })
    expect(await shown($)).toBe('engine')
  })

  test('says starting when the command is typed, and goes if the turn saves nothing', async ($, on) => {
    world(on)
    await type($, '/revue:revue')
    expect(await shown($)).toContain('Revue · starting')
    await $.turn.complete({ answer: '', durationMs: 1, isAborted: false, turnId: 't1', reason: 'answer' })
    expect(await shown($)).toBe('engine')
  })

  test('shows a saved review on every surface', async ($, on) => {
    const { clock } = world(on)
    await save($, clock, STATE)
    for (const surface of ['terminal', 'desktop'] as const) {
      const text = await shown($, surface)
      expect(text).toContain('Revue · stage 4 of 10, Clarify · your turn')
      expect(text).toContain('1 of about 2 answered · 1 to go · Goals')
    }
  })

  test('follows a review the Skill tool resumes, from the read of its state', async ($, on) => {
    const { files, clock } = world(on)
    files.set(PATH, { text: STATE, mtimeMs: 1 })
    await $.tool.call({ tool: 'Skill', skill: 'revue:revue' })
    await clock.advance(10)
    await $.tool.call({ tool: 'Read', file_path: `/work/${PATH}` })
    expect(await shown($)).toContain('stage 4 of 10')
  })

  test('catches a save made by a script that names no review', async ($, on) => {
    const { files, clock, script } = world(on)
    await save($, clock, STATE)
    script.run = () => files.set(PATH, { text: STATE.replace('Stage: 4', 'Stage: 6'), mtimeMs: clock.now() })
    await clock.advance(10)
    await $.tool.call({ tool: 'Bash', command: 'python3 save.py' })
    expect(await shown($)).toContain('stage 6 of 10')
  })

  test('leaves an old finished review alone', async ($, on) => {
    const { files, clock } = world(on)
    files.set(PATH, { text: 'Stage: done\n', mtimeMs: 1 })
    await clock.advance(10)
    await $.tool.call({ tool: 'Read', file_path: `/work/${PATH}` })
    expect(await shown($)).not.toContain('complete')
  })

  test('mutes and checks off a finished review on every surface, and no other', async ($, on) => {
    const { clock } = world(on)
    const drawn = async (surface: 'terminal' | 'desktop') => {
      const ui = await $.ui.mount({ ...BAND, surface })
      const head = await ui.find({ type: 'Text', text: /^Revue/ })
      const bar = await ui.findAll({ type: 'Text', text: /━/ })
      const ticks = await ui.findAll({ type: 'Text', text: /✔/ })
      const icons = await ui.findAll({ type: 'Svg' })
      await ui.unmount()
      return {
        isDim: head?.props.dimColor === true,
        colors: [...new Set(bar.map(t => t.props.color))],
        checks: [...ticks.map(() => 'text'), ...icons.map(() => 'icon')],
      }
    }
    const surfaces = [
      ['terminal', 'diffAdded', 'text'],
      ['desktop', '#018A1485', 'icon'],
    ] as const
    for (const [surface, finished, check] of surfaces) {
      await save($, clock, STATE)
      expect(await drawn(surface)).toEqual({ isDim: false, colors: ['success', 'warning', 'subtle'], checks: [] })
      await save($, clock, STATE.replace('Stage: 4', 'Stage: done'))
      expect(await drawn(surface)).toEqual({ isDim: true, colors: [finished], checks: [check] })
    }
  })

  test('keeps a finished review through later prompts, work and a look back at it', async ($, on) => {
    const { clock } = world(on)
    await save($, clock, FINISHED)
    await clock.advance(10)
    await type($, 'now fix the login bug')
    await $.tool.call({ tool: 'Bash', command: 'ls' })
    await $.tool.call({ tool: 'Read', file_path: `/work/${PATH}` })
    await $.turn.complete({ answer: '', durationMs: 1, isAborted: false, turnId: 't1', reason: 'answer' })
    expect(await shown($)).toContain('Revue · complete')
  })

  test('keeps a finished review when a revue call starts no new one', async ($, on) => {
    const { clock } = world(on)
    await save($, clock, FINISHED)
    await clock.advance(10)
    await type($, '/revue explain the first finding')
    await $.turn.complete({ answer: '', durationMs: 1, isAborted: false, turnId: 't1', reason: 'answer' })
    expect(await shown($)).toContain('Revue · complete')
  })

  test('replaces a finished review when another one saves', async ($, on) => {
    const { files, clock } = world(on)
    await save($, clock, FINISHED)
    await clock.advance(10)
    await type($, '/revue')
    await clock.advance(10)
    const other = '/work/.revue/checkout/state.md'
    await $.tool.call({ tool: 'Write', file_path: other, content: STATE.replace('Stage: 4', 'Stage: 2') })
    expect(files.size).toBe(2)
    expect(await shown($)).toContain('stage 2 of 10')
  })

  test('replaces a finished review when an earlier one is read to resume it', async ($, on) => {
    const { files, clock } = world(on)
    files.set('.revue/checkout/state.md', { text: STATE.replace('Stage: 4', 'Stage: 7'), mtimeMs: 1 })
    await save($, clock, FINISHED)
    await clock.advance(10)
    await $.tool.call({ tool: 'Read', file_path: '/work/.revue/checkout/state.md' })
    expect(await shown($)).toContain('stage 7 of 10')
  })

  test('clears a finished review on /clear', async ($, on) => {
    const { clock } = world(on)
    await save($, clock, FINISHED)
    await $.session.end({ reason: 'clear', sessionId: 's1', resume: { id: 's1' } })
    expect(await shown($)).toBe('engine')
  })

  test('says unavailable rather than count a broken file', async ($, on) => {
    const { clock } = world(on)
    await save($, clock, 'Stage: soon\n')
    expect(await shown($)).toContain('progress unavailable')
  })

  test('ignores a subagent', async ($, on) => {
    world(on)
    await $.tool.call({ tool: 'Write', file_path: `/work/${PATH}`, content: STATE, agentId: 'a1' })
    expect(await shown($)).toBe('engine')
  })

  test('stays hidden in a new session after it was hidden', async ($, on) => {
    const { clock } = world(on, { isHidden: true })
    await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
    await save($, clock, STATE)
    expect(await shown($)).toBe('engine')
  })

  test('hides and shows on its command', async ($, on) => {
    const { clock } = world(on)
    await save($, clock, STATE)
    await toggle($)
    expect(await shown($)).toBe('engine')
    await toggle($)
    expect(await shown($)).toContain('stage 4 of 10')
  })
})

describe('the chat counter note', () => {
  test('is never sent when nothing draws the band', async ($, on) => {
    const { clock } = world(on)
    await save($, clock, STATE)
    expect(noteIn(await save($, clock, STATE))).toBe('')
  })

  test('says to leave the counter out while the band is on screen', async ($, on) => {
    const { clock } = world(on)
    await type($, '/revue')
    const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
    expect(noteIn(await save($, clock, STATE))).toContain('Leave the question counter out')
    await ui.unmount()
  })

  test('asks for the counter back once the band is hidden', async ($, on) => {
    const { clock } = world(on)
    await type($, '/revue')
    const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
    await save($, clock, STATE)
    await toggle($)
    expect(noteIn(await save($, clock, STATE))).toContain('Put the question counter back')
    expect(noteIn(await save($, clock, STATE))).toBe('')
    await ui.unmount()
  })

  test('is not added to a call that saved nothing', async ($, on) => {
    const { clock } = world(on)
    await type($, '/revue')
    const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
    await save($, clock, STATE)
    expect(noteIn(await $.tool.call({ tool: 'Bash', command: 'ls' }))).toBe('')
    await ui.unmount()
  })
})
