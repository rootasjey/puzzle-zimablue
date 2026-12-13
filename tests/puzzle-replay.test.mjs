import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { preparePuzzleReplay, savePuzzleReplaySession } from '../shared/utils/puzzle-replay.ts'

test('replay starts at the current revision when an older account session exists', async () => {
  let fetched = false
  const preparation = await preparePuzzleReplay(true, true, async () => {
    fetched = true
    return { revision: 4, attempt: 'older-account-attempt' }
  })

  assert.equal(fetched, true)
  assert.deepEqual(preparation, { ready: true, revision: 4, attempt: 'older-account-attempt' })
})

test('replay starts at revision zero when no account session exists', async () => {
  const preparation = await preparePuzzleReplay(true, true, async () => null)
  assert.deepEqual(preparation, { ready: true, revision: 0, attempt: '' })
})

test('replay does not proceed when the current account session cannot be read', async () => {
  const preparation = await preparePuzzleReplay(true, true, async () => {
    throw new Error('session service unavailable')
  })
  assert.deepEqual(preparation, { ready: false, revision: 0, attempt: '' })
})

test('replay overwrites an existing session using its current revision, retrying a concurrent update', async () => {
  const writes = []
  const result = await savePuzzleReplaySession(4, 'new-replay-attempt', async (revision, attempt) => {
    writes.push({ revision, attempt })
    return writes.length === 1
      ? { saved: false, session: { revision: 5, attempt: 'concurrent-account-attempt' } }
      : { saved: true, session: { revision: 6, attempt } }
  })

  assert.deepEqual(writes, [
    { revision: 4, attempt: 'new-replay-attempt' },
    { revision: 5, attempt: 'new-replay-attempt' },
  ])
  assert.deepEqual(result, { ready: true, revision: 6, attempt: 'new-replay-attempt' })
})

test('replay creates a session when none exists and stays pending after a write failure', async () => {
  assert.deepEqual(await savePuzzleReplaySession(0, 'new-replay-attempt', async revision => ({
    saved: revision === 0,
    session: revision === 0 ? { revision: 1, attempt: 'new-replay-attempt' } : null,
  })), { ready: true, revision: 1, attempt: 'new-replay-attempt' })
  assert.equal((await savePuzzleReplaySession(0, 'new-replay-attempt', async () => { throw new Error('offline') })).ready, false)
})

test('the replay action saves the new attempt before removing the one-time return query', async () => {
  const source = await readFile(new URL('../app/components/PuzzleBoard.vue', import.meta.url), 'utf8')
  const requestRestart = source.slice(source.indexOf('async function requestRestart()'), source.indexOf('async function forfeitMasterAttempt()'))
  assert.ok(requestRestart.indexOf('savePuzzleReplaySession') < requestRestart.indexOf('delete query.attempt'))
  assert.ok(requestRestart.indexOf('delete query.attempt') < requestRestart.indexOf('restoreBoard(replayGeneration, [])'))
})
