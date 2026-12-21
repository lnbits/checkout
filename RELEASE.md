# Checkout 0.1.0 · development candidate

Rust WASM migration of [LNbits SatsPay Server](https://github.com/lnbits/satspay). Requires LNbits dev 8cb59c1d92a57280687e5729b7a15babe443eef2. Released 1.7.1 is incompatible. Fresh installations only.

Development prerelease. Caller and explorer compatibility remains limited. See BLOCKERS.md.

The public payment page exports a charge QR as PNG or PDF with the new `ext.download` grant. The merchant dashboard splits large CSV exports into confirmed downloads. Admin themes now apply to controls that appear after tab and payment changes.
