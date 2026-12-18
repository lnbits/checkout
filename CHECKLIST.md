# Checkout verification

Source [SatsPay Server](https://github.com/lnbits/satspay/tree/0c4b222ac940a9e3a72a8c4ff43c6b26cab8847e), MIT © 2023 LNbits.

| Legacy behavior | Verification |
|---|---|
| Merchant table, form, QR, wallet discovery, theme editor, settings, public BIP21 page | Chromium, original and guest, mobile and desktop, both themes |
| Lightning, minute lifetime, fiat and merchant return link | FakeWallet, decoded invoice, settled event, scheduler, WooCommerce request contract |
| Core receiving readiness, Watchonly, network separation | Two users, real address reservation, simulated scans and rejection of Python Watchonly |
| Mempool, partial payments, fasttrack, zeroconf | Address-specific sums, duplicates, pending changes, confirmation, expiry |
| Webhook delivery and explicit recovery | HTTPS allowlist, paid event replay, response loss and manual retry |
| Lifecycle, schema, owner boundaries and release artifact | Installer, permission approval, ZIP validators, disable and re-enable |

## Local evidence

- `make check` passed eight native tests, one Rust documentation test, formatting, and warning-free native and WASM Clippy.
- `make test-integration` uses temporary isolated LNbits data, a generated test-only merchant and buyer, public HTTPS response fixtures, and generated disposable wallet descriptors. Watchonly is installed through the real manager. Core address and wallet snapshots are synthetic.
- The paired browser views are the merchant dashboard, charge form and public payment page at 1440 × 960 and 390 × 844, each light and dark. Independent sessions and data records produce different IDs, QR payloads and remaining seconds. The selected sidebar extension differs. The parent shell limits the dialog overlay and keeps the header visible.
- The browser verifies one new Lightning charge, decodes rendered QR codes through the pinned core's local ZXing module, checks a combined Bitcoin and Lightning request, verifies a custom theme, switches payment tabs and follows a paid event through the refresh socket to the completion button.
- Admin settings and theme mutations are checked at the API boundary. The original WooCommerce plugin source and HTTP contract were reviewed. WordPress, production chain data and production delivery services were not used.
- [Compatibility limitations](BLOCKERS.md) keep this build unreleased even when tests pass.
