# Checkout verification

Source [SatsPay Server](https://github.com/lnbits/satspay/tree/0c4b222ac940a9e3a72a8c4ff43c6b26cab8847e), MIT © 2023 LNbits.

| Legacy behavior | Verification |
|---|---|
| Merchant table, form, QR, wallet discovery, theme editor, settings, public BIP21 page | Chromium, original and guest, mobile and desktop, both themes |
| Lightning, minute lifetime, fiat and merchant return link | FakeWallet, decoded invoice, settled event, scheduler, WooCommerce request contract |
| Core receiving readiness, Watchonly, network separation | Two users, real address reservation, simulated scans and local Esplora |
| Mempool, partial payments, fasttrack, zeroconf | Address-specific sums, duplicates, pending changes, confirmation, expiry |
| Webhook delivery and explicit recovery | HTTPS allowlist, paid event replay, response loss and manual retry |
| Lifecycle, schema, owner boundaries and release artifact | Installer, permission approval, ZIP validators, disable and re-enable |
