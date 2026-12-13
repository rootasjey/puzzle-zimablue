import assert from 'node:assert/strict'
import test from 'node:test'
import { createConfirmedProgressClaim } from '../shared/utils/confirmed-progress-claim.ts'

test('replay waits for an in-flight progress claim and only proceeds after it succeeds', async () => {
  let resolveSave
  let saveCount = 0
  const claim = createConfirmedProgressClaim(() => {
    saveCount++
    return new Promise(resolve => { resolveSave = resolve })
  })
  let replayed = false
  const completionWatch = claim.ensureSaved()
  const replayAction = claim.ensureSaved().then(saved => { if (saved) replayed = true })

  assert.equal(saveCount, 1)
  assert.equal(replayed, false)
  resolveSave()
  assert.equal(await completionWatch, true)
  await replayAction
  assert.equal(replayed, true)
  assert.equal(claim.saved, true)
})

test('a failed progress claim prevents replay and can be retried later', async () => {
  let saveCount = 0
  const claim = createConfirmedProgressClaim(async () => {
    saveCount++
    if (saveCount === 1) throw new Error('progress service unavailable')
  })

  assert.equal(await claim.ensureSaved(), false)
  assert.equal(claim.saved, false)
  assert.equal(await claim.ensureSaved(), true)
  assert.equal(saveCount, 2)
})

test('reset allows the next completed puzzle to be claimed separately', async () => {
  let saveCount = 0
  const claim = createConfirmedProgressClaim(async () => { saveCount++ })
  assert.equal(await claim.ensureSaved(), true)
  claim.reset()
  assert.equal(claim.saved, false)
  assert.equal(await claim.ensureSaved(), true)
  assert.equal(saveCount, 2)
})

test('a late response from a prior claim cannot confirm a later puzzle', async () => {
  let resolveSave
  const claim = createConfirmedProgressClaim(() => new Promise(resolve => { resolveSave = resolve }))
  const pending = claim.ensureSaved()
  claim.reset()
  resolveSave()
  assert.equal(await pending, true)
  assert.equal(claim.saved, false)
})
