import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'

export async function screens({
  base,
  core,
  owner,
  original,
  legacy,
  inv,
  call
}) {
  const {chromium} = createRequire(core + '/package.json')('playwright')
  const zx = createRequire(core + '/package.json')('zxing-wasm/reader')
  zx.setZXingModuleOverrides({
    wasmBinary: readFileSync(
      core + '/node_modules/zxing-wasm/dist/reader/zxing_reader.wasm'
    )
  })
  const browser = await chromium.launch()
  try {
    for (const width of [1440, 390])
      for (const dark of [false, true])
        for (const prior of original ? [true, false] : [false]) {
          const ctx = await browser.newContext({
            viewport: {width, height: width === 390 ? 844 : 960},
            timezoneId: 'UTC',
            deviceScaleFactor: 2
          })
          const errors = []
          const page = await ctx.newPage()
          page.setDefaultTimeout(15000)
          page.on('pageerror', e => errors.push(e.message))
          page.on('console', m => {
            if (
              m.type() === 'error' ||
              /content security policy/i.test(m.text())
            )
              errors.push(m.text().slice(0, 120))
          })
          await page.addInitScript(() => {
            if (window === window.top && location.protocol === 'http:')
              localStorage.setItem('lnbits.disclaimerShown', 'true')
          })
          await ctx.addCookies([
            {name: 'cookie_access_token', value: owner, url: base},
            {name: 'is_lnbits_user_authorized', value: 'true', url: base}
          ])
          const root = prior ? '/satspay/' : '/ext/checkout'
          const name =
            (prior ? 'original' : 'checkout') +
            '-' +
            width +
            '-' +
            (dark ? 'dark' : 'light')
          const capture = async view => {
            await page.waitForTimeout(380)
            await page.screenshot({
              scale: 'css',
              path: 'dist/' + name + '-' + view + '.png'
            })
          }
          try {
            await page.goto(base + root + '?dark=' + dark)
            const frame = prior
              ? page
              : page.frameLocator('iframe.wasm-extension-frame')
            await frame.getByText('Market stall', {exact: true}).waitFor()
            await frame
              .locator(dark ? 'body.body--dark' : 'body.body--light')
              .waitFor()
            await capture('admin')
            await frame.getByRole('button', {name: 'New charge'}).click()
            const dialog = frame.locator('.q-dialog')
            await dialog.getByLabel('*Description').waitFor()
            await capture('form')
            if (!prior && width === 1440 && !dark) {
              await dialog.getByLabel('*Description').fill('Tea')
              await dialog.getByLabel('*Amount (sats)').fill('42')
              await dialog.getByLabel('*Mins valid', {exact: false}).fill('10')
              await dialog
                .getByRole('checkbox', {name: 'LNbits wallet'})
                .click()
              await dialog.locator('.q-select').last().click()
              await frame.getByRole('option').first().click()
              await dialog.getByRole('button', {name: 'Create Charge'}).click()
              await frame
                .getByRole('link', {name: 'Tea', exact: true})
                .waitFor()
              const created = (await call('/charges')).find(
                c => c.description === 'Tea'
              )
              assert.equal(created.amount, 42)
              await call('/charge/' + created.id, 'DELETE')
            }
            await ctx.clearCookies()
            const payment = prior ? legacy : inv
            await page.goto(
              base +
                (prior ? '/satspay/' : '/ext/checkout/') +
                payment.id +
                '?dark=' +
                dark
            )
            await frame.getByText('Organic coffee', {exact: true}).waitFor()
            await frame
              .locator(dark ? 'body.body--dark' : 'body.body--light')
              .waitFor()
            await frame
              .locator('.q-tab-panel svg,.q-tab-panel canvas,.q-tab-panel img')
              .first()
              .waitFor()
            await capture('public')
            if (!prior) {
              const png = await frame
                .locator('.q-responsive')
                .first()
                .screenshot()
              const rows = await zx.readBarcodesFromImageFile(new Blob([png]))
              assert.ok(
                rows.some(
                  x =>
                    x.text === 'LIGHTNING:' + inv.payment_request.toUpperCase()
                ),
                'Unscannable Lightning invoice'
              )
              assert.deepEqual(errors, [])
            }
            console.log('PASS', name)
          } catch (e) {
            if (!prior)
              console.error(
                'Browser errors',
                errors.map(m => m.replace(/[a-zA-Z0-9._-]{16,}/g, '[redacted]'))
              )
            throw e
          } finally {
            await ctx.close()
          }
        }
  } finally {
    await browser.close()
  }
}
export async function checkoutPayment({base, core, invoice, pay}) {
  const require = createRequire(core + '/package.json')
  const zx = require('zxing-wasm/reader')
  const browser = await require('playwright').chromium.launch()
  try {
    const page = await browser.newPage({
      viewport: {width: 1440, height: 1000},
      deviceScaleFactor: 2
    })
    const errors = []
    page.on('pageerror', () => errors.push('page'))
    page.on('console', m => {
      if (m.type() === 'error' || /content security policy/i.test(m.text()))
        errors.push('console')
    })
    await page.addInitScript(() => {
      if (window === window.top && location.protocol === 'http:')
        localStorage.setItem('lnbits.disclaimerShown', 'true')
    })
    let signal = false
    page.on('websocket', socket => {
      if (socket.url().includes('checkout'))
        socket.on('framereceived', () => {
          signal = true
        })
    })
    await page.goto(base + '/ext/checkout/' + invoice.id)
    const frame = page.frameLocator('iframe.wasm-extension-frame')
    await frame.getByText('Organic coffee', {exact: true}).waitFor()
    await page.waitForTimeout(500)
    assert.equal(
      await frame
        .locator('.text-h4')
        .first()
        .evaluate(n => getComputedStyle(n).color),
      'rgb(200, 105, 66)'
    )
    const png = await frame.locator('.q-responsive').first().screenshot()
    const rows = await zx.readBarcodesFromImageFile(new Blob([png]))
    const expected =
      'bitcoin:' +
      invoice.onchainaddress.toUpperCase() +
      '?amount=0.00002000&lightning=' +
      invoice.payment_request.toUpperCase()
    assert.ok(
      rows.some(x => x.text === expected),
      'BIP21 QR must match the charge exactly'
    )
    const file = await fetch(
      base + '/api/v1/ext/checkout/charge/qr/' + invoice.id + '/uqr/png'
    )
    assert.equal(file.status, 200)
    const exported = await zx.readBarcodesFromImageFile(await file.blob())
    assert.ok(
      exported.some(x => x.text === expected),
      'BIP21 PNG must match the displayed payment'
    )
    await frame.getByRole('tab', {name: /Lightning/i}).click()
    await page.waitForTimeout(450)
    await pay(invoice.payment_request)
    await frame.getByRole('button', {name: 'Back to Merchant'}).waitFor()
    assert.ok(signal, 'Expected a refresh signal from the Checkout WebSocket')
    assert.deepEqual(errors, [])
    console.log(
      'PASS custom theme, decoded BIP21, Lightning switch, WebSocket refresh and completion button'
    )
  } finally {
    await browser.close()
  }
}
