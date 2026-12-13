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
): Promise<PuzzleReplayPreparation> {
  let revision = initialRevision
  for (let retry = 0; retry < 3; retry++) {
    try {
      const result = await writeSession(revision, attempt)
      if (result.saved && result.session) {
        return { ready: true, revision: result.session.revision, attempt }
      }
      if (!result.session) return { ready: false, revision, attempt: '' }
      revision = result.session.revision
    } catch {
      return { ready: false, revision, attempt: '' }
    }
  }
  return { ready: false, revision, attempt: '' }
}
