export function createConfirmedProgressClaim(saveProgress: () => Promise<void>) {
  let saved = false
  let pending: Promise<boolean> | null = null
  let generation = 0

  return {
    get saved() {
      return saved
    },
    ensureSaved(): Promise<boolean> {
      if (saved) return Promise.resolve(true)
      if (pending) return pending

      const currentGeneration = generation
      const claim = saveProgress()
        .then(() => {
          if (currentGeneration === generation) saved = true
          return true
        })
        .catch(() => false)
        .finally(() => {
          if (pending === claim) pending = null
        })
      pending = claim
      return claim
    },
    reset() {
      generation++
      saved = false
      pending = null
    },
  }
}
