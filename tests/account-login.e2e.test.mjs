import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

const enabled = process.env.PUZZLE_ZIMABLUE_E2E === '1'

test('local browser login preserves and claims the guest result through refresh and replay', { skip: !enabled }, async () => {
  const required = ['PUZZLE_E2E_BASE_URL', 'PUZZLE_E2E_EMAIL', 'PUZZLE_E2E_PASSWORD', 'PUZZLE_E2E_DATE', 'PUZZLE_E2E_COMPLETED_ATTEMPT']
  for (const name of required) assert.ok(process.env[name], `Set ${name} for the local browser regression.`)

  const baseUrl = process.env.PUZZLE_E2E_BASE_URL.replace(/\/$/, '')
  const email = process.env.PUZZLE_E2E_EMAIL
  const password = process.env.PUZZLE_E2E_PASSWORD
  const puzzleDate = process.env.PUZZLE_E2E_DATE
  const completedAttempt = process.env.PUZZLE_E2E_COMPLETED_ATTEMPT
  const binary = process.env.PUZZLE_E2E_CHROMIUM ?? 'chromium'
  const profile = await mkdtemp(join(tmpdir(), 'puzzle-zimablue-e2e-'))
  const browser = spawn(binary, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--remote-allow-origins=*',
    '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore' })
  let page

  try {
    let port
    for (let attempt = 0; attempt < 100; attempt++) {
      try {
        port = Number((await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0])
        break
      } catch {
        if (browser.exitCode !== null) throw new Error(`Chromium exited with code ${browser.exitCode}.`)
        await new Promise(resolve => setTimeout(resolve, 100))
      }
    }
    assert.ok(port, 'Chromium did not expose its local DevTools port.')
    const devtools = `http://127.0.0.1:${port}`
    const versionResponse = await fetch(`${devtools}/json/version`)
    assert.equal(versionResponse.status, 200)
    const loginUrl = new URL('/compte/connexion', `${baseUrl}/`)
    loginUrl.searchParams.set('puzzleDate', puzzleDate)
    loginUrl.searchParams.set('attempt', completedAttempt)
    const targetResponse = await fetch(`${devtools}/json/new?${encodeURIComponent(loginUrl.href)}`, { method: 'PUT' })
    assert.equal(targetResponse.status, 200)
    const target = await targetResponse.json()
    page = await connectToPage(target.webSocketDebuggerUrl)
    await page.send('Page.enable')
    await page.send('Runtime.enable')
    await page.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true })
    page.on('Fetch.requestPaused', async event => {
      await page.send('Fetch.fulfillRequest', {
        requestId: event.requestId,
        responseCode: 200,
        responseHeaders: [{ name: 'Content-Type', value: 'image/svg+xml' }],
        body: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640"><rect width="640" height="640" fill="#2878b8"/></svg>').toString('base64'),
      })
    })
    await page.send('Fetch.enable', { patterns: [{ urlPattern: '*zimablue.cc*', requestStage: 'Request' }] })

    await waitFor(page, 'Boolean(document.querySelector("form input[type=email]"))')
    await waitFor(page, 'Boolean(document.querySelector("form")?.__vueParentComponent)', 30_000)
    await page.evaluate('localStorage.setItem("puzzle-zimablue:sounds-enabled", "false")')
    await fillAndSubmit(page, email, `${password}!`)
    const failedLogin = await waitFor(page, 'document.querySelector("[role=alert]")?.innerText || ""')
    assert.match(failedLogin, /connexion|incorrect|identifiants/i)
    const pending = await page.evaluate('({url:location.href, login:!!document.querySelector("form"), attempt:new URL(location.href).searchParams.get("attempt")})')
    assert.equal(pending.login, true)
    assert.equal(pending.attempt, completedAttempt)

    await fillAndSubmit(page, email, password)
    await waitFor(page, 'Boolean(document.querySelector(".completion-replay-button"))', 60_000)
    const returned = await page.evaluate('({url:location.href, replay:!!document.querySelector(".completion-replay-button")})')
    const returnedUrl = new URL(returned.url)
    assert.equal(returnedUrl.pathname, `/jouer/${puzzleDate}`)
    assert.equal(returnedUrl.searchParams.get('attempt'), completedAttempt)
    assert.equal(returned.replay, true)
    if (process.env.PUZZLE_E2E_SCREENSHOT) {
      const screenshot = await page.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true })
      await writeFile(process.env.PUZZLE_E2E_SCREENSHOT, Buffer.from(screenshot.data, 'base64'))
    }

    const statsAfterLogin = await waitForStats(page, puzzleDate)
    assert.equal(statsAfterLogin.completions.filter(item => item.puzzleDate === puzzleDate).length, 1)
    await page.send('Page.reload')
    await waitFor(page, 'Boolean(document.querySelector(".completion-replay-button"))', 60_000)
    await waitFor(page, 'Boolean(document.querySelector(".game-panel")?.__vueParentComponent)', 30_000)
    const statsAfterRefresh = await page.evaluate(`fetch("/api/account/stats").then(response => response.json())`)
    assert.equal(statsAfterRefresh.completions.filter(item => item.puzzleDate === puzzleDate).length, 1)

    await page.evaluate('document.querySelector(".completion-replay-button")?.click()')
    await waitFor(page, '!new URL(location.href).searchParams.has("attempt")', 30_000)
    const session = await page.evaluate(`fetch("/api/account/puzzle-session?puzzleId=${encodeURIComponent(`daily:${puzzleDate}`)}").then(response => response.json())`)
    assert.ok(session.session)
    assert.notEqual(session.session.attempt, completedAttempt)
    await page.send('Page.reload')
    await waitFor(page, '!new URL(location.href).searchParams.has("attempt") && Boolean(document.querySelector(".board-tools")) && !document.querySelector(".completion-replay-button")', 60_000)
    await waitFor(page, 'Boolean(document.querySelector(".game-panel")?.__vueParentComponent)', 30_000)

    await page.send('Network.enable')
    await page.send('Network.clearBrowserCookies')
    await page.send('Page.navigate', { url: loginUrl.href })
    await waitFor(page, 'Boolean(document.querySelector("form")?.__vueParentComponent)', 30_000)
    await page.evaluate('document.querySelector(".auth-back")?.click()')
    await waitFor(page, 'Boolean(document.querySelector(".game-panel")?.__vueParentComponent && document.querySelector(".completion-replay-button"))', 60_000)
    const guestReturn = await page.evaluate('({url:location.href,replay:!!document.querySelector(".completion-replay-button")})')
    const guestReturnUrl = new URL(guestReturn.url)
    assert.equal(guestReturnUrl.pathname, `/jouer/${puzzleDate}`)
    assert.equal(guestReturnUrl.searchParams.get('attempt'), completedAttempt)
    assert.equal(guestReturn.replay, true)

    await page.evaluate('document.querySelector(".completion-replay-button")?.click()')
    await waitFor(page, '!new URL(location.href).searchParams.has("attempt") && Boolean(document.querySelector(".board-tools")) && !document.querySelector(".completion-replay-button")', 30_000)
    const guestSession = await readLocalSession(page, puzzleDate)
    assert.ok(guestSession)
    assert.notEqual(guestSession.attempt, completedAttempt)
    await page.send('Page.reload')
    await waitFor(page, '!new URL(location.href).searchParams.has("attempt") && Boolean(document.querySelector(".board-tools")) && !document.querySelector(".completion-replay-button")', 60_000)
    await waitFor(page, 'Boolean(document.querySelector(".game-panel")?.__vueParentComponent)', 30_000)
    const restoredGuestSession = await readLocalSession(page, puzzleDate)
    assert.equal(restoredGuestSession.attempt, guestSession.attempt)
    assert.ok(restoredGuestSession.savedAt >= guestSession.savedAt)
  } finally {
    page?.ws.close()
    browser.kill('SIGTERM')
    await new Promise(resolve => {
      if (browser.exitCode !== null) return resolve()
      const timeout = setTimeout(() => {
        browser.kill('SIGKILL')
        resolve()
      }, 5000)
      browser.once('exit', () => {
        clearTimeout(timeout)
        resolve()
      })
    })
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
  }
})

async function connectToPage(webSocketUrl) {
  const ws = new WebSocket(webSocketUrl)
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true })
    ws.addEventListener('error', reject, { once: true })
  })
  let nextId = 0
  const pending = new Map()
  ws.addEventListener('message', event => {
    const message = JSON.parse(event.data)
    if (!pending.has(message.id)) return
    const handlers = pending.get(message.id)
    pending.delete(message.id)
    message.error ? handlers.reject(new Error(message.error.message)) : handlers.resolve(message.result)
  })
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })
  return {
    ws,
    send,
    on(method, callback) {
      ws.addEventListener('message', event => {
        const message = JSON.parse(event.data)
        if (message.method === method) void callback(message.params)
      })
    },
    async evaluate(expression) {
      const response = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
      if (response.exceptionDetails) throw new Error(response.exceptionDetails.text)
      return response.result.value
    },
  }
}

async function waitFor(page, expression, timeout = 20_000) {
  const deadline = Date.now() + timeout
  while (Date.now() < deadline) {
    try {
      const value = await page.evaluate(expression)
      if (value) return value
    } catch {
      // Navigation can briefly destroy the execution context between polls.
    }
    await new Promise(resolve => setTimeout(resolve, 200))
  }
  const state = await page.evaluate('({url:location.href, form:!!document.querySelector("form"), email:document.querySelector("input[type=email]")?.value, passwordLength:document.querySelector("input[type=password]")?.value.length, alert:document.querySelector("[role=alert]")?.innerText, buttonDisabled:document.querySelector("form button")?.disabled})').catch(() => null)
  throw new Error(`Timed out waiting for browser state: ${expression}; observed ${JSON.stringify(state)}`)
}

async function waitForStats(page, puzzleDate) {
  return waitFor(page, `fetch("/api/account/stats").then(response => response.json()).then(stats => stats.completions.some(item => item.puzzleDate === ${JSON.stringify(puzzleDate)}) ? stats : null)`, 30_000)
}

async function readLocalSession(page, puzzleDate) {
  return page.evaluate(`JSON.parse(localStorage.getItem(${JSON.stringify(`puzzle-zimablue:session:daily:${puzzleDate}`)}))`)
}

async function fillAndSubmit(page, email, password) {
  await page.evaluate('document.querySelector("input[type=email]").focus()')
  await pressKey(page, 'a', 65, 2, 'KeyA')
  await pressKey(page, 'Backspace', 8)
  await page.send('Input.insertText', { text: email })
  await pressKey(page, 'Tab', 9)
  assert.equal(await page.evaluate('document.activeElement?.type'), 'password')
  await pressKey(page, 'a', 65, 2, 'KeyA')
  await pressKey(page, 'Backspace', 8)
  await page.send('Input.insertText', { text: password })
  await pressKey(page, 'Tab', 9)
  assert.equal(await page.evaluate('document.activeElement?.tagName'), 'BUTTON')
  assert.equal(await page.evaluate(`document.querySelector("input[type=email]").value === ${JSON.stringify(email)} && document.querySelector("input[type=password]").value === ${JSON.stringify(password)}`), true)
  await pressKey(page, 'Enter', 13)
}

async function pressKey(page, key, windowsVirtualKeyCode, modifiers = 0, code = key) {
  const keyDown = { type: 'keyDown', key, code, windowsVirtualKeyCode, modifiers }
  if (key === 'Enter') Object.assign(keyDown, { text: '\r', unmodifiedText: '\r' })
  await page.send('Input.dispatchKeyEvent', keyDown)
  await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode, modifiers })
}
