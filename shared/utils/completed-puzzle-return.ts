import { decodePuzzleAttempt, MAX_ATTEMPT_LENGTH, type PuzzleLayout } from './puzzle-attempt.ts'

export interface CompletedPuzzleReturn {
  attempt: string
  preserveAccountSession: true
}

export function resolveCompletedPuzzleReturn(layout: PuzzleLayout, attempt: unknown): CompletedPuzzleReturn | null {
  if (typeof attempt !== 'string' || attempt.length > MAX_ATTEMPT_LENGTH) return null
  const decoded = decodePuzzleAttempt(layout, attempt)
  return decoded?.order.every((piece, slot) => piece === slot)
    ? { attempt, preserveAccountSession: true }
    : null
}
