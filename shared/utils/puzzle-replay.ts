export interface PuzzleReplaySession {
  revision: number
  attempt: string
}

export interface PuzzleReplayPreparation {
  ready: boolean
  revision: number
  attempt: string
}

export interface PuzzleReplayWriteResult {
  saved: boolean
  session: PuzzleReplaySession | null
}

export type PuzzleReplaySaveResult =
  | { status: 'saved'; revision: number; attempt: string }
  | { status: 'conflict'; revision: number; attempt: string }
  | { status: 'failed' }

export async function preparePuzzleReplay(
  isCompletedReturn: boolean,
  isLoggedIn: boolean,
  loadAccountSession: () => Promise<PuzzleReplaySession | null>,
): Promise<PuzzleReplayPreparation> {
  if (!isCompletedReturn || !isLoggedIn) {
    return { ready: true, revision: 0, attempt: '' }
  }

  try {
    const session = await loadAccountSession()
    return {
      ready: true,
      revision: session?.revision ?? 0,
      attempt: session?.attempt ?? '',
    }
  } catch {
    return { ready: false, revision: 0, attempt: '' }
  }
}

export async function savePuzzleReplaySession(
  initialRevision: number,
  attempt: string,
  writeSession: (expectedRevision: number, attempt: string) => Promise<PuzzleReplayWriteResult>,
): Promise<PuzzleReplaySaveResult> {
  try {
    const result = await writeSession(initialRevision, attempt)
    if (result.saved && result.session) {
      return { status: 'saved', revision: result.session.revision, attempt }
    }
    if (!result.saved && result.session) {
      return { status: 'conflict', revision: result.session.revision, attempt: result.session.attempt }
    }
  } catch {
    return { status: 'failed' }
  }
  return { status: 'failed' }
}
