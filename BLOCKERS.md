# Compatibility findings

Checkout passes the requested lifetime to Lightning invoice creation. The FakeWallet test decodes the signed invoice and checks 900 seconds for a 15-minute charge.

The [WASM client](https://github.com/lnbits/lnbits/blob/8cb59c1d92a57280687e5729b7a15babe443eef2/lnbits/core/wasm_ext/client/extensions.py) requires an enabled WASM target. Python Watchonly cannot be used. Manage on-chain addresses and confirmation scans with LNbits core until a compatible WASM target is available. Private explorers are unsupported.

WooCommerce clients using the old Python paths and invoice keys require an independent client update. Checkout uses the authenticated extension API.
