export type Mark = 'queued' | 'asked' | 'closed' | 'parked' | 'dropped'

export type Question = { mark: Mark; group: string }

export type Stage = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 'done'

export type Review = { stage: Stage; questions: Question[] }

export type View =
  | { kind: 'idle' }
  | { kind: 'starting' }
  | { kind: 'review'; review: Review }
  | { kind: 'unavailable' }

// `since` is when this session started using revue; `named` is the last state.md a tool call named.
export type Run = { since: number; named: string | null }

declare module 'claude-code' {
  interface PluginState {
    revue: { run: Run | null; view: View; isHidden: boolean; isToldOn: boolean }
  }
}
