// Match the limits of the LNbits CSV bridge. The parent quotes and neutralizes
// cells, and asks the merchant to confirm each file separately.
function chargeFiles(columns, charges) {
  const size = value => new TextEncoder().encode(JSON.stringify(value)).length
  const headers = columns.map(c => c.label)
  const overhead = size({columns: headers, rows: []})
  const files = []
  let rows = []
  let bytes = overhead
  for (const charge of charges) {
    const row = columns.map(c => String(charge[c.field] ?? ''))
    const length = size(row)
    if (length + overhead > 1048576)
      throw new Error('Charge exceeds the CSV export size limit.')
    if (
      rows.length === 10000 ||
      bytes + length + (rows.length ? 1 : 0) > 1048576
    ) {
      files.push({columns: headers, rows})
      rows = []
      bytes = overhead
    }
    bytes += length + (rows.length ? 1 : 0)
    rows.push(row)
  }
  files.push({columns: headers, rows})
  return files
}

// Admin themes remain local to the checkout. Apply individual properties so
// the sandbox never needs a stylesheet, imports, images or external fonts.
function checkoutTheme() {
  let current
  let rules = []
  const changed = new Map()
  function reset() {
    for (const [el, original] of changed) {
      for (const [name, value, priority] of original)
        el.style.setProperty(name, value, priority)
    }
    changed.clear()
  }
  function apply(css) {
    if (current !== css) {
      reset()
      current = css
      rules = []
      for (const [, selector, body] of (css || '').matchAll(
        /([^{}]+)\{([^{}]*)\}/g
      )) {
        const styles = []
        for (const declaration of body.split(';')) {
          const i = declaration.indexOf(':')
          if (i < 1) continue
          const name = declaration.slice(0, i).trim().toLowerCase()
          const value = declaration
            .slice(i + 1)
            .replace(/!\s*important\s*$/i, '')
            .trim()
          if (
            /^(?:color|background(?:-color)?|font(?:-size|-family|-weight|-style)?|border(?:-(?:top|right|bottom|left))?(?:-radius|-width|-color|-style)?|(?:margin|padding)(?:-top|-right|-bottom|-left)?|box-shadow|text-shadow|text-align|line-height|letter-spacing|text-transform|text-decoration|word-spacing|white-space|overflow-wrap|--q-(?:primary|secondary|accent|positive|negative|warning|info))$/.test(
              name
            ) &&
            CSS.supports(name.startsWith('--q-') ? 'color' : name, value)
          )
            styles.push([name, value])
        }
        if (styles.length) rules.push([selector.trim(), styles])
      }
    }
    for (const el of changed.keys()) if (!el.isConnected) changed.delete(el)
    for (const [selector, styles] of rules) {
      let targets
      try {
        targets = document.querySelectorAll(selector)
      } catch {
        continue
      }
      for (const el of targets) {
        if (
          el !== document.body &&
          (!el.closest('#checkout') || el.closest('.checkout-code'))
        )
          continue
        if (!changed.has(el)) changed.set(el, [])
        const original = changed.get(el)
        for (const [name, value] of styles) {
          if (!original.some(([key]) => key === name))
            original.push([
              name,
              el.style.getPropertyValue(name),
              el.style.getPropertyPriority(name)
            ])
          // Quasar colors and the host theme use important utility classes.
          el.style.setProperty(name, value, 'important')
        }
      }
    }
  }
  return {apply, reset}
}
