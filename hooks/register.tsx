import { atom, read, update } from 'claude-code'
import type { Color, EngineInterface, Register } from 'claude-code'

import type { View } from '../types'
import { bandOf, segmentWidth } from './band'
import type { Segment } from './band'
import { parseState } from './state'
import { isRevuePrompt, isRevueSkill, isStatePath, newestSince, statePathIn } from './track'
import type { Saved } from './track'

const run = atom({ plugin: 'revue', key: 'run' } as const, null)
const view = atom({ plugin: 'revue', key: 'view' } as const, { kind: 'idle' })
const isHidden = atom({ plugin: 'revue', key: 'isHidden' } as const, false)
const isToldOn = atom({ plugin: 'revue', key: 'isToldOn' } as const, false)

const COMMAND = 'revue-progress'

const NOTE_ON =
  'The Revue progress band is on screen and shows the stage and question counts. Leave the question counter out of your messages.'
const NOTE_OFF = 'The Revue progress band is off screen. Put the question counter back on your messages.'

// Theme keys, so the bar follows the person's theme. A finished review's bar takes the diff green,
// a muted green in the terminal's dark and light themes: `dimColor` on `success` draws grey there,
// which reads like the stages still ahead.
const COLORS: Record<Segment, Color> = {
  done: 'success',
  current: 'warning',
  ahead: 'subtle',
  finished: 'diffAdded',
}

// The desktop app draws `diffAdded` brighter than `success`, so a finished review takes its own
// green there. No hook can read which theme the app is in, so the green is see-through: it draws
// dark over the dark theme and pale over the light one. The `85` and the 0.52 are the same opacity.
const FINISHED_GREEN = '#018A14'
const DESKTOP_COLORS: Record<Segment, Color> = { ...COLORS, finished: `${FINISHED_GREEN}85` }
// A filled circle with the check cut out of it, so the band's background shows through.
const CHECK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path fill="${FINISHED_GREEN}" fill-opacity="0.52" fill-rule="evenodd" d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM11.7 4.3 7 9 4.3 6.3 3 7.6l4 4 6-6Z"/></svg>`

// Whether the last draw put the band on screen. False in a session that draws nothing, such as `claude -p`.
let isDrawn = false
// The state.md and write time last read, so that only a new write counts as one.
let lastStamp = ''

// Starts following a review. A finished one stays on the band until the next review saves its
// first state, so a revue call that starts none leaves it there.
async function start($: EngineInterface, since: number) {
  const current = await read($, view)
  const isFinished = current.kind === 'review' && current.review.stage === 'done'
  if ((await read($, run)) !== null && !isFinished) return
  await update($, run, () => ({ since, named: null }))
  if (!isFinished) await update($, view, () => ({ kind: 'starting' }))
}

async function reset($: EngineInterface) {
  lastStamp = ''
  await update($, run, () => null)
  await update($, view, () => ({ kind: 'idle' }))
}

async function statOf($: EngineInterface, path: string): Promise<Saved | null> {
  try {
    return { path, mtimeMs: (await $.fs.stat(path)).mtimeMs }
  } catch {
    return null
  }
}

// The saved reviews under the working directory, for a write no tool call named, such as a script's.
async function reviewPaths($: EngineInterface): Promise<string[]> {
  try {
    const entries = await $.fs.list('.revue')
    return entries.filter(entry => entry.kind === 'dir').map(entry => `.revue/${entry.name}/state.md`)
  } catch {
    return []
  }
}

// Reads the review this session is on into `view`. True when its state.md was written since the last read.
async function refresh($: EngineInterface): Promise<boolean> {
  const current = await read($, run)
  if (current === null) return false

  const paths = [...(current.named === null ? [] : [current.named]), ...(await reviewPaths($))]
  const files: Saved[] = []
  for (const path of paths) {
    const file = await statOf($, path)
    if (file !== null) files.push(file)
  }

  const written = newestSince(files, current.since)
  const path = written?.path ?? current.named
  if (path === null) return false

  let next: View
  try {
    const review = parseState(await $.fs.read(path))
    next = review === null ? { kind: 'unavailable' } : { kind: 'review', review }
  } catch {
    // A state.md that was named but is not there yet leaves the band as it is.
    return false
  }
  // Reading a finished review while looking for one to resume is not this session's review.
  if (written === null && next.kind === 'review' && next.review.stage === 'done') return false

  await update($, view, () => next)

  if (written === null) return false
  const stamp = `${written.path}@${written.mtimeMs}`
  const isNew = stamp !== lastStamp
  lastStamp = stamp
  return isNew
}

// What to tell Claude after it saved the review, or null for nothing.
async function noteAfterSave($: EngineInterface): Promise<string | null> {
  const isOn = isDrawn && !(await read($, isHidden)) && (await read($, view)).kind === 'review'
  const wasOn = await read($, isToldOn)
  if (isOn !== wasOn) await update($, isToldOn, () => isOn)
  if (isOn) return NOTE_ON
  return wasOn ? NOTE_OFF : null
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    try {
      const stored = await $.store.get('isHidden')
      await update($, isHidden, () => stored === true)
    } catch {}
    // A taken name throws, and a hook that throws is skipped; register last.
    try {
      await $.command.register({ name: COMMAND, description: 'Show or hide the Revue progress band.' })
    } catch {}
    return next(e)
  })

  // /clear ends the session and starts no new one, so the reset is here.
  on('session.end', async ($, e, next) => {
    await reset($)
    await update($, isToldOn, () => false)
    return next(e)
  })

  on('skill.prompt', async ($, e, next) => {
    if (isRevueSkill(e.skill)) await start($, await $.clock.now())
    return next(e)
  })

  // `skill.prompt` can be answered above this mod, so a typed command and the Skill tool count too.
  on('prompt.submit', async ($, e, next) => {
    try {
      if (isRevuePrompt(e.text)) await start($, await $.clock.now())
    } catch {}
    return next(e)
  })

  on('tool.call', { tool: ['Read', 'Write', 'Edit', 'Bash', 'Skill'] }, async ($, e, next) => {
    // A subagent's calls, such as the blind first read's, are not the review's progress.
    if (e.agentId !== undefined) return next(e)

    try {
      if (e.tool === 'Skill') {
        if (isRevueSkill(String(e.skill))) await start($, await $.clock.now())
      } else {
        const named =
          e.tool === 'Bash' ? statePathIn(String(e.command)) : isStatePath(String(e.file_path)) ? String(e.file_path) : null
        if (named !== null) {
          await start($, await $.clock.now())
          await update($, run, current => (current === null ? null : { ...current, named }))
        }
      }
    } catch {}

    const result = await next(e)

    try {
      if (e.tool === 'Skill' || result.deny !== undefined) return result
      const isSaved = await refresh($)
      if (!isSaved) return result
      const note = await noteAfterSave($)
      return note === null ? result : { ...result, context: [...(result.context ?? []), note] }
    } catch {
      // The band is an extra: a failure here must never cost the tool its result.
      return result
    }
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined) {
      try {
        await refresh($)
        // A turn that ends with nothing saved is a review run without saving: nothing to show.
        if ((await read($, view)).kind === 'starting') await update($, view, () => ({ kind: 'idle' }))
      } catch {}
    }
    return next(e)
  })

  on('command.run', { command: COMMAND }, async $ => {
    const wasHidden = await read($, isHidden)
    await update($, isHidden, () => !wasHidden)
    await $.store.set('isHidden', !wasHidden)
    return { text: wasHidden ? 'Revue progress shown.' : 'Revue progress hidden.' }
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const current = await read($, view)
    if (e.props.hasSurvey || current.kind === 'idle' || (await read($, isHidden))) {
      isDrawn = false
      return next(e)
    }
    isDrawn = !e.props.isCollapsed

    const { Box, Text } = $.ui.resolve(e)
    const { head, segments, detail } = bandOf(current, e.props.isWorking)
    const width = segmentWidth(e.props.bodyColumns)
    const colors = e.surface === 'desktop' ? DESKTOP_COLORS : COLORS
    const isFinished = current.kind === 'review' && current.review.stage === 'done'
    // Only the desktop app's drawing has been seen with a vector, so the rest get a text check.
    const Svg = e.surface === 'desktop' ? $.ui.resolve(e).Svg : null

    return (
      <Box flexDirection="column" paddingTop={e.surface === 'terminal' ? 0 : 1}>
        <Box gap={1} alignItems="center">
          <Text dimColor={isFinished} wrap="truncate">
            {head}
          </Text>
          {!isFinished ? null : Svg === null ? (
            <Text color={colors.finished}>✔</Text>
          ) : (
            <Svg source={CHECK} alt="checkmark" width={14} height={14} />
          )}
        </Box>
        {width > 0 && segments.length > 0 ? (
          <Box>
            {segments.map(segment => (
              <Text color={colors[segment]}>{`${'━'.repeat(width - 1)} `}</Text>
            ))}
          </Box>
        ) : null}
        {detail === '' ? null : (
          <Text dimColor wrap="truncate">
            {detail}
          </Text>
        )}
      </Box>
    )
  })
}
