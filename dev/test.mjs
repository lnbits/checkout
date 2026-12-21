import assert from 'node:assert/strict'
import {readFileSync, writeFileSync, renameSync, existsSync} from 'node:fs'
import {randomUUID} from 'node:crypto'
import {screens, checkoutPayment} from './browser.mjs'
const {BASE_URL: base, ADMIN_TOKEN: owner, LNBITS_CORE_PATH: core} = process.env
assert.ok(base.startsWith('http://127.0.0.1:'))
async function http(path, method = 'GET', body, token = owner, key = null) {
  const res = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? {Authorization: 'Bearer ' + token} : {}),
      ...(key ? {'X-Api-Key': key} : {})
    },
    body: JSON.stringify(body)
  })
  if (!res.ok) {
    const detail = String((await res.json().catch(() => ({}))).detail || '')
    const kind = [
      'schedule',
      'time',
      'active',
      'database',
      'locked',
      'limit',
      'wallet',
      'invoice',
      'transaction',
      'pending',
      'rate',
      'unavailable',
      'failed',
      'payment',
      'input',
      'storage',
      'syntax',
      'trap',
      'timeout',
      'wasm',
      'status',
      'permission',
      'amount',
      'host',
      'setup',
      'error',
      'invalid',
      'worker',
      'busy'
    ].filter(x => detail.toLowerCase().includes(x))
    throw new Error(
      [
        new Date().toISOString(),
        method,
        path.split('/').slice(0, 6).join('/'),
        res.status,
        kind.join(',')
      ].join(' ')
    )
  }
  return res.json()
}
const endpoint = '/api/v1/ext/checkout'
async function call(path, method, body, token, ok = true) {
  if (ok) return http(endpoint + path, method, body, token)
  const res = await fetch(base + endpoint + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token
    },
    body: JSON.stringify(body)
  })
  assert.ok(
    [400, 401, 403, 404].includes(res.status),
    path + ' should be denied'
  )
}
const password = randomUUID()
await http('/users/api/v1/user', 'POST', {
  username: 'player',
  password,
  password_repeat: password
})
const {access_token: visitor} = await http(
  '/api/v1/auth',
  'POST',
  {username: 'player', password},
  null
)
await http('/api/v1/extension/checkout/enable', 'PUT', undefined, visitor)
const guestWallet = (await http('/api/v1/auth', 'GET', undefined, visitor))
  .wallets[0]
await http('/users/api/v1/balance', 'PUT', {id: guestWallet.id, amount: 50000})
const pay = bolt11 =>
  http(
    '/api/v1/payments',
    'POST',
    {out: true, bolt11},
    null,
    guestWallet.adminkey
  )
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function command(action) {
  const cmd = process.env.LNBITS_DATA_FOLDER + '/command'
  writeFileSync(cmd + '.tmp', action)
  renameSync(cmd + '.tmp', cmd)
  for (let i = 0; i < 200 && existsSync(cmd); i++) await wait(100)
  assert.ok(!existsSync(cmd), 'Fixture did not acknowledge command')
}
const folder = process.env.LNBITS_DATA_FOLDER + '/'
const fault = mode => writeFileSync(folder + 'fault', mode)
const calls = () =>
  existsSync(folder + 'calls')
    ? readFileSync(folder + 'calls', 'utf8')
        .trim()
        .split('\n')
        .map(x => JSON.parse(x))
    : []
const getCharge = id => call('/charge/' + id)
const publicRead = id => call('/charge/public/' + id, 'GET', undefined, null)
const refresh = id => call('/charge/balance/' + id, 'PUT')
const wallets = await call('/wallets')
const wallet = wallets.wallets[0].id
const merchant = (await http('/api/v1/auth')).wallets.find(w => w.id === wallet)
const btc = (await call('/onchain-wallets'))[0]
assert.equal(btc.status, 'ready')
// The fixture is a Python extension. The WASM host must reject it.
await call('/watchonly', 'GET', undefined, owner, false)
assert.deepEqual(await call('/onchain-wallets', 'GET', undefined, visitor), [])
const defaults = await call('/settings')
await call('/settings', 'PUT', {...defaults, network: 'Testnet4'}, owner, false)
await call(
  '/settings',
  'PUT',
  {...defaults, mempool_allow_private_ips: true},
  owner,
  false
)
assert.equal(defaults.network, 'Mainnet')
const restricted = await fetch(base + endpoint + '/settings', {
  headers: {authorization: 'Bearer ' + visitor}
})
assert.ok([401, 403].includes(restricted.status))
const request = {
  lnbitswallet: wallet,
  name: 'Market stall',
  description: 'Organic coffee',
  amount: 100,
  time: 15
}
await call('/charge', 'POST', request, visitor, false)
await call(
  '/charge',
  'POST',
  {...request, onchainwallet: 'core:' + btc.id, lnbitswallet: null},
  visitor,
  false
)
await call(
  '/charge',
  'POST',
  {...request, lnbitswallet: guestWallet.id},
  owner,
  false
)
await call(
  '/charge',
  'POST',
  {...request, webhook: 'https://127.0.0.1/'},
  owner,
  false
)
const original = process.env.SATSPAY_SOURCE
const legacy = original
  ? await http('/satspay/api/v1/charge', 'POST', request, null, merchant.inkey)
  : null
const inv = await call('/charge', 'POST', request)
await command('expiry:' + (legacy?.payment_hash || '') + ':' + inv.payment_hash)
assert.equal((await publicRead(inv.id)).description, request.description)
const qrUrl = (id, kind, format) =>
  base + endpoint + '/charge/qr/' + id + '/' + kind + '/' + format
const download = await fetch(qrUrl(inv.id, 'ln', 'png'))
assert.equal(download.status, 200)
assert.equal(download.headers.get('content-type'), 'image/png')
assert.equal(
  download.headers.get('content-disposition'),
  'attachment; filename="checkout-ln.png"'
)
const png = new Uint8Array(await download.arrayBuffer())
assert.deepEqual([...png.slice(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10])
assert.equal((await fetch(qrUrl(inv.id, 'btc', 'png'))).status, 400)
const pdf = await fetch(qrUrl(inv.id, 'ln', 'pdf'))
assert.equal(pdf.status, 200)
assert.equal(pdf.headers.get('content-type'), 'application/pdf')
assert.equal(
  Buffer.from(await pdf.arrayBuffer())
    .subarray(0, 5)
    .toString(),
  '%PDF-'
)
console.log('PASS payment QR attachment formats and unavailable payment method')
await call('/charge/' + inv.id, 'GET', undefined, visitor, false)
assert.deepEqual(await call('/charges', 'GET', undefined, visitor), [])
assert.equal((await call('/charges?limit=1&offset=0')).length, 1)
if (legacy) {
  const probed = await fetch(base + endpoint + '/charge', {
    method: 'POST',
    headers: {'X-Api-Key': merchant.inkey, 'Content-Type': 'application/json'},
    body: JSON.stringify(request)
  })
  assert.ok([401, 403].includes(probed.status))
  console.log(
    'BLOCKED WooCommerce hardcoded path and key-only auth',
    probed.status,
    'against guest, legacy 200'
  )
}
console.log(
  'PASS guest, Python Watchonly rejection, permissions, two-user access and public projection'
)
if (!process.env.API_ONLY)
  await screens({base, core, owner, original, legacy, inv, call})
const theme = await call('/themes', 'POST', {
  title: 'Coffee',
  custom_css: '#custom-css .text-h4{color:rgb(200, 105, 66)}'
})
await call(
  '/themes',
  'POST',
  {title: 'Unsafe', custom_css: '@import "https://evil.example"'},
  owner,
  false
)
assert.equal((await call('/themes'))[0].title, 'Coffee')
const hook = 'https://shop.example/callback/fixture'
const order = {
  ...request,
  webhook: hook,
  completelink: 'https://shop.example/success',
  currency: 'eur',
  currency_amount: '1.25',
  custom_css: theme.css_id
}
const fiat = await call('/charge', 'POST', {
  ...order,
  onchainwallet: 'core:' + btc.id
})
assert.equal(fiat.amount, 2000)
const initial = await publicRead(fiat.id)
assert.equal(initial.style, '#custom-css .text-h4{color:rgb(200, 105, 66)}')
for (const key of ['webhook', 'lnbitswallet', 'extra', 'completelink', 'token'])
  assert.ok(!(key in initial))
if (process.env.API_ONLY) await pay(fiat.payment_request)
else await checkoutPayment({base, core, invoice: fiat, pay})
await command(fiat.payment_hash)
await command('recover')
assert.equal((await publicRead(fiat.id)).completelink, order.completelink)
assert.equal((await fetch(qrUrl(fiat.id, 'ln', 'png'))).status, 400)
assert.equal((await getCharge(fiat.id)).delivery, 'delivered')
assert.equal(calls().length, 1)
assert.equal(calls()[0][0], 'GET')
await call(
  '/charge/webhook/' + fiat.id,
  'POST',
  {confirmed_undelivered: true},
  owner,
  false
)
console.log(
  'PASS fiat, CSS, Lightning event replay, GET webhook and scheduled reconciliation'
)
await call('/settings', 'PUT', {...defaults, webhook_method: 'POST'})
for (const mode of ['failed', 'unknown']) {
  fault(mode)
  const c = await call('/charge', 'POST', {...request, webhook: hook})
  await pay(c.payment_request)
  await command(c.payment_hash)
  assert.equal((await getCharge(c.id)).delivery, mode)
  const before = calls().length
  await command('recover')
  await call('/charge/webhook/' + c.id, 'POST', {}, owner, false)
  assert.equal(calls().length, before)
  fault('')
  await call('/charge/webhook/' + c.id, 'POST', {confirmed_undelivered: true})
  assert.equal(calls().length, before + 1)
  assert.equal(calls().at(-1)[1], calls().at(-2)[1])
  assert.equal(calls().at(-1)[0], 'POST')
}
console.log(
  'PASS failed responses, lost responses and explicit retry with stable idempotency key'
)
const onchain = {...request, onchainwallet: 'core:' + btc.id}
const [one, two] = await Promise.all([
  call('/charge', 'POST', onchain),
  call('/charge', 'POST', {...onchain, lnbitswallet: null, zeroconf: true})
])
assert.ok(one.onchainaddress !== two.onchainaddress)
assert.ok(!('token' in (await publicRead(one.id))))
const scan = (c, confirmed, pending, age = 0) =>
  command(['scan', c.onchainaddress, confirmed, pending, age].join(':'))
await scan(one, 100, 0, 500)
await call('/charge/balance/' + one.id, 'PUT', undefined, owner, false)
assert.equal((await getCharge(one.id)).paid, false)
await scan(one, 40, 60)
const partial = await refresh(one.id)
assert.equal(partial.paid, false)
assert.equal(partial.balance, 40)
assert.equal(partial.pending, 60)
await scan(two, 0, 100)
assert.equal((await refresh(two.id)).paid, true)
await scan(one, 100, 0)
await command('recover')
assert.equal((await getCharge(one.id)).paid, true)
console.log(
  'PASS two distinct reserved core addresses, stale-scan rejection, partial, zeroconf and confirmation'
)
const fastOrder = await call('/charge', 'POST', {
  ...onchain,
  lnbitswallet: null,
  fasttrack: true
})
await scan(fastOrder, 0, 100)
assert.equal((await refresh(fastOrder.id)).paid, false)
assert.equal((await publicRead(fastOrder.id)).paid, true)
await scan(fastOrder, 100, 0)
assert.equal((await refresh(fastOrder.id)).paid, true)
console.log('PASS fasttrack display and confirmed merchant payment')

const changed = await call('/themes/' + theme.css_id, 'POST', {
  title: 'Forest',
  custom_css: '.q-card{color:green}'
})
assert.equal(changed.title, 'Forest')
await call('/themes/' + theme.css_id, 'DELETE')
assert.deepEqual(await call('/themes'), [])
assert.deepEqual(await call('/settings', 'DELETE'), defaults)
console.log('PASS admin theme and settings lifecycle')
