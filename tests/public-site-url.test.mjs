import assert from 'node:assert/strict'
import test from 'node:test'
import { resolvePublicSiteUrl } from '../server/utils/public-site-url.ts'

const productionUrl = 'https://puzzle.zimablue.cc'

test('uses the branch Preview origin for verification and reset links', () => {
  assert.equal(
    resolvePublicSiteUrl(productionUrl, 'https://agent-chat-builder-puzzle-zimablue.account.workers.dev/compte/verifier'),
    'https://agent-chat-builder-puzzle-zimablue.account.workers.dev',
  )
})

test('uses immutable Workers Preview deployment origins', () => {
  assert.equal(
    resolvePublicSiteUrl(productionUrl, 'https://a1b2c3-puzzle-zimablue.account.workers.dev/en/account/reset-password'),
    'https://a1b2c3-puzzle-zimablue.account.workers.dev',
  )
})

test('keeps the configured origin for production and untrusted hosts', () => {
  for (const requestUrl of [
    'https://puzzle.zimablue.cc/compte/verifier',
    'https://puzzle-zimablue.account.workers.dev/compte/verifier',
    'https://attacker-puzzle-zimablue.workers.dev/compte/verifier',
    'http://agent-chat-builder-puzzle-zimablue.account.workers.dev/compte/verifier',
    'https://agent-chat-builder-puzzle-zimablue.account.workers.dev:8443/compte/verifier',
    'not a URL',
  ]) {
    assert.equal(resolvePublicSiteUrl(productionUrl, requestUrl), productionUrl, requestUrl)
  }
})
