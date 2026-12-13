export interface CompleteAccountLoginOptions {
  returnToMaster: boolean
  puzzleDate: string
  puzzleAttempt: string
  gameReturnTo: string
  accountReturnTo: string
  login: () => Promise<void>
  refreshSession: () => Promise<void>
  claimPuzzle: (puzzleDate: string, attempt: string) => Promise<void>
}

export async function completeAccountLogin(options: CompleteAccountLoginOptions): Promise<string> {
  await options.login()
  await options.refreshSession()

  if (options.puzzleDate && options.puzzleAttempt) {
    try {
      await options.claimPuzzle(options.puzzleDate, options.puzzleAttempt)
    } catch {
      // The completed attempt remains in the game's local session and can be claimed there.
    }
  }

  return options.returnToMaster || (options.puzzleDate && options.puzzleAttempt)
    ? options.gameReturnTo
    : options.accountReturnTo
}
