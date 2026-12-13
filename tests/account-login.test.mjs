import assert from 'node:assert/strict'
import test from 'node:test'
import { completeAccountLogin } from '../shared/utils/account-login.ts'

const baseOptions = {
  returnToMaster: false,
  puzzleDate: '2026-12-13',
  puzzleAttempt: 'completed-attempt',
  gameReturnTo: '/jouer/2026-12-13',
  accountReturnTo: '/compte',
  login: async () => {},
  refreshSession: async () => {},
  claimPuzzle: async () => {},
}

test('successful login claims a completed guest puzzle before returning to its game', async () => {
  const calls = []
  const destination = await completeAccountLogin({
    ...baseOptions,
    login: async () => calls.push('login'),
    refreshSession: async () => calls.push('session'),
    claimPuzzle: async (date, attempt) => calls.push(`claim:${date}:${attempt}`),
  })

  assert.equal(destination, '/jouer/2026-12-13')
  assert.deepEqual(calls, ['login', 'session', 'claim:2026-12-13:completed-attempt'])
})

test('a failed progress claim still returns to the game with the attempt pending', async () => {
  const calls = []
  const destination = await completeAccountLogin({
    ...baseOptions,
    claimPuzzle: async () => {
      calls.push('claim')
      throw new Error('local progress service unavailable')
    },
  })

  assert.equal(destination, '/jouer/2026-12-13')
  assert.deepEqual(calls, ['claim'])
})

test('login failures do not claim progress or resolve a destination', async () => {
  let claimed = false
  await assert.rejects(completeAccountLogin({
    ...baseOptions,
    login: async () => { throw new Error('invalid credentials') },
    claimPuzzle: async () => { claimed = true },
  }), /invalid credentials/)
  assert.equal(claimed, false)
})

test('Master return and ordinary account login keep their existing destinations', async () => {
  assert.equal(await completeAccountLogin({ ...baseOptions, returnToMaster: true, puzzleDate: '', puzzleAttempt: '', gameReturnTo: '/master' }), '/master')
  assert.equal(await completeAccountLogin({ ...baseOptions, puzzleDate: '', puzzleAttempt: '' }), '/compte')
})
