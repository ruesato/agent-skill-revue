// What tells the mod that revue is in use, and which saved review to follow.

export function isRevueSkill(name: string): boolean {
  return /^(revue:)?revue$/.test(name)
}

export function isRevuePrompt(text: string): boolean {
  return /^\s*\/(revue:)?revue(?=\s|$)/.test(text)
}

export function isStatePath(path: string): boolean {
  return /(^|\/)\.revue\/[^/]+\/state\.md$/.test(path)
}

// The state.md a shell command names, or null. A glob names no particular review.
export function statePathIn(command: string): string | null {
  return /(?:[^\s'"=<>|;&()*?]*\/)?\.revue\/[^\s'"/*?]+\/state\.md/.exec(command)?.[0] ?? null
}

export type Saved = { path: string; mtimeMs: number }

// The most recently written of `files` since `since`; the first of equals wins.
export function newestSince(files: readonly Saved[], since: number): Saved | null {
  let newest: Saved | null = null
  for (const file of files) {
    if (file.mtimeMs >= since && (newest === null || file.mtimeMs > newest.mtimeMs)) newest = file
  }
  return newest
}
