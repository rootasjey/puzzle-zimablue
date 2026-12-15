import assert from 'node:assert/strict'
import test from 'node:test'
import { completeAccountLogin } from '../shared/utils/account-login.ts'

const baseOptions = {
  returnToMaster: false,
  puzzleDate: '2026-12-13',
  puzzleAttempt: 'completed-attempt',
  gameReturnTo: '/jouer/2026-12-13?attempt=completed-attempt',
  accountReturnTo: '/compte',
  login: async () => {},
  refreshSession: async () => {},
}

test('successful login refreshes the session before returning with the completed guest attempt', async () => {
  const calls = []
  const destination = await completeAccountLogin({
    ...baseOptions,
    login: async () => calls.push('login'),
    refreshSession: async () => calls.push('session'),
  })

  assert.equal(destination, '/jouer/2026-12-13?attempt=completed-attempt')
  assert.deepEqual(calls, ['login', 'session'])
})

test('login failures do not claim progress or resolve a destination', async () => {
  let refreshed = false
  await assert.rejects(completeAccountLogin({
    ...baseOptions,
    login: async () => { throw new Error('invalid credentials') },
    refreshSession: async () => { refreshed = true },
  }), /invalid credentials/)
  assert.equal(refreshed, false)
})

test('Master return and ordinary account login keep their existing destinations', async () => {
  assert.equal(await completeAccountLogin({ ...baseOptions, returnToMaster: true, puzzleDate: '', puzzleAttempt: '', gameReturnTo: '/master' }), '/master')
  assert.equal(await completeAccountLogin({ ...baseOptions, puzzleDate: '', puzzleAttempt: '' }), '/compte')
})
