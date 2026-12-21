# Checkout v0.2.0 development prerelease

Download charge QR codes as PNG or PDF and export large CSV files in batches. Merchant themes now persist across tab and payment changes.

Administrators must approve the new `ext.download` permission. Legacy WooCommerce clients and Python Watchonly are unsupported. Use a configured core wallet for on-chain payments.

Requires LNbits **1.8.0-rc1** with the development host APIs. Tested on [LNbits dev 1e19454393](https://github.com/lnbits/lnbits/commit/1e19454393f2f3b8479ec2decd1e1ff636c20ea8) with FakeWallet. Earlier builds with the same version may lack required APIs.

Verify `checkout-0.2.0.zip` against `SHA256SUMS`. Data from the original Python extension [LNbits SatsPay Server](https://github.com/lnbits/satspay) is not imported.
