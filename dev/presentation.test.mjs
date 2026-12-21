import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const source = readFileSync(new URL('presentation.js', import.meta.url), 'utf8')
const {chargeFiles} = runInNewContext(source + '\n;({chargeFiles})', {
  TextEncoder
})
const columns = [{label: 'Name', field: 'name'}]

test('CSV files obey row and byte limits with no dropped charges', () => {
  const charges = Array.from({length: 10001}, (_, i) => ({name: i}))
  const files = chargeFiles(columns, charges)
  assert.equal(files.length, 2)
  assert.equal(files[0].rows.length, 10000)
  assert.equal(files[1].rows[0][0], '10000')
  const long = {name: 'é'.repeat(270000)}
  const unicode = chargeFiles(columns, [long, long])
  assert.equal(unicode.length, 2)
  for (const file of unicode) {
    assert.equal(file.rows.length, 1)
    assert.ok(Buffer.byteLength(JSON.stringify(file)) <= 1048576)
  }
  assert.throws(
    () => chargeFiles(columns, [{name: 'é'.repeat(530000)}]),
    /size limit/
  )
})

test('theme supports Quasar colors and late-rendered content while leaving QR controls alone', () => {
  const element = qr => {
    const values = new Map()
    return {
      isConnected: true,
      closest: s => s === '#checkout' || (qr && s === '.checkout-code'),
      style: {
        getPropertyValue: k => values.get(k) || '',
        getPropertyPriority: () => '',
        setProperty: (k, v) => values.set(k, v)
      }
    }
  }
  const qr = element(true)
  const item = element(false)
  const elements = [qr, item]
  const theme = runInNewContext(source + '\n;checkoutTheme()', {
    document: {querySelectorAll: () => elements},
    CSS: {supports: () => true}
  })
  const css =
    '.q-card { --q-primary: orange; color: red !important; position: fixed }'
  theme.apply(css)
  assert.equal(item.style.getPropertyValue('color'), 'red')
  assert.equal(item.style.getPropertyValue('position'), '')
  assert.equal(qr.style.getPropertyValue('color'), '')
  const next = element(false)
  elements.push(next)
  theme.apply(css)
  assert.equal(next.style.getPropertyValue('--q-primary'), 'orange')
  theme.apply('')
  assert.equal(next.style.getPropertyValue('--q-primary'), '')
  assert.equal(item.style.getPropertyValue('color'), '')
})
