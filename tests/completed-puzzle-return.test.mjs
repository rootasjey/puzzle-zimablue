import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { createPuzzleOrder, encodePuzzleAttempt } from '../shared/utils/puzzle-attempt.ts'
import { resolveCompletedPuzzleReturn } from '../shared/utils/completed-puzzle-return.ts'

const layout = { puzzleId: 'daily:2026-12-13', gridRows: 3, gridColumns: 3 }

function solvedAttempt() {
  const order = createPuzzleOrder(layout.puzzleId, layout.gridRows, layout.gridColumns, 12)
  const moves = []
  for (let slot = 0; slot < order.length; slot++) {
    if (order[slot] === slot) continue
    const other = order.indexOf(slot, slot + 1)
    assert.notEqual(other, -1)
    ;[order[slot], order[other]] = [order[other], order[slot]]
    moves.push([slot, other])
  }
  return encodePuzzleAttempt(layout, 12, moves)
}

test('completed return restores the solved guest board while preserving the stored account session', () => {
  const attempt = solvedAttempt()
  assert.deepEqual(resolveCompletedPuzzleReturn(layout, attempt), {
    attempt,
    preserveAccountSession: true,
  })
})

test('incomplete, malformed, oversized, or wrong-puzzle return attempts are ignored', () => {
  const incomplete = encodePuzzleAttempt(layout, 12, [])
  assert.equal(resolveCompletedPuzzleReturn(layout, incomplete), null)
  assert.equal(resolveCompletedPuzzleReturn(layout, 'invalid'), null)
  assert.equal(resolveCompletedPuzzleReturn(layout, 'x'.repeat(10_081)), null)
  assert.equal(resolveCompletedPuzzleReturn({ ...layout, puzzleId: 'daily:2026-12-12' }, solvedAttempt()), null)
  assert.equal(resolveCompletedPuzzleReturn(layout, ['not', 'a', 'string']), null)
})

test('the game restores the completed return before loading an account session and leaves that session untouched', async () => {
  const source = await readFile(new URL('../app/components/PuzzleBoard.vue', import.meta.url), 'utf8')
  const returnBranch = source.indexOf('if (!masterMode.value && completedPuzzleReturn.value?.preserveAccountSession)')
  const accountSessionBranch = source.indexOf('if (isLoggedIn)', returnBranch)
  assert.notEqual(returnBranch, -1)
  assert.ok(accountSessionBranch > returnBranch)
  assert.doesNotMatch(source.slice(returnBranch, accountSessionBranch), /writeLocalSession|saveSession|puzzle-session/)
  assert.doesNotMatch(await readFile(new URL('../app/pages/compte/connexion.vue', import.meta.url), 'utf8'), /\/api\/account\/progress/)
})
