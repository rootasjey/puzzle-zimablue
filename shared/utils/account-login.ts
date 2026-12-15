export interface CompleteAccountLoginOptions {
  returnToMaster: boolean
  puzzleDate: string
  puzzleAttempt: string
  gameReturnTo: string
  accountReturnTo: string
  login: () => Promise<void>
  refreshSession: () => Promise<void>
}

export async function completeAccountLogin(options: CompleteAccountLoginOptions): Promise<string> {
  await options.login()
  await options.refreshSession()

  return options.returnToMaster || (options.puzzleDate && options.puzzleAttempt)
    ? options.gameReturnTo
    : options.accountReturnTo
}
