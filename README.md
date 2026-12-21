# Checkout

A Rust WASM migration of [LNbits SatsPay Server](https://github.com/lnbits/satspay/tree/0c4b222ac940a9e3a72a8c4ff43c6b26cab8847e), with its MIT-licensed templates, translations, and icon. It supports Lightning, on-chain and combined BIP21 checkouts.

**Unreleased development version.** Use a fresh, isolated test installation with FakeWallet. Checkout requires [LNbits dev 8cb59c1d92a57280687e5729b7a15babe443eef2](https://github.com/lnbits/lnbits/tree/8cb59c1d92a57280687e5729b7a15babe443eef2). The API supports Lightning durations of 1 to 10,080 minutes. The form caps entry at 1,440 minutes. The signed invoice uses the requested duration. There is no registry release or Python data import.

## Missing features

- **Legacy WooCommerce integration.** The original plugin uses SatsPay paths and invoice-key authentication. A merchant client must use the Checkout routes and an LNbits account bearer token. Tests covered charge creation and status checks during webhook delivery. WordPress itself was not tested.
- **Watchonly** requires an enabled WASM implementation. Python Watchonly cannot be called from this host. Use a configured core Bitcoin wallet for on-chain payments. Select **Load WASM Watchonly wallets** only with an enabled, compatible WASM provider.
- **Sandbox limits.** Remote stylesheets and automatic redirects are unavailable. Use local themes and confirmed completion links. LNbits accepts QR downloads in PNG and PDF formats. Copy SVG source to save a vector version.

See the [compatibility findings](BLOCKERS.md) for reproductions and the [verification checklist](CHECKLIST.md) for tested workflows.

![Checkout merchant dashboard](docs/merchant.png)
![Checkout on mobile](docs/checkout.png)

## Test installation and setup

Build the ZIP below. Use the clean manager test for a temporary FakeWallet installation or expose a local test manifest whose release points to the generated ZIP with the matching SHA-256. Select Checkout in the development extension manager, review the permissions and activate it. Enable it for the merchant account. Existing Python extension data is untouched. Keep the two installations separate.

1. Choose **New charge**. Enter a description, price in sats or fiat and lifetime in minutes. Fiat charges use the LNbits sats-per-unit rate and round to the nearest sat with ties to even. A Lightning or combined charge accepts 1–10,080 whole minutes. Checkout passes that duration in seconds when creating the signed invoice.
2. Select an owned Lightning wallet, a configured and backed-up core Bitcoin wallet, or both for a unified BIP21 QR.
3. For on-chain payments, choose the network under **Settings**. Use an approved HTTPS explorer, such as the default mempool.space origin with the appropriate network path. Core confirmations require a fresh, successful core scan. Watchonly uses the explorer's address transaction history.
4. **Zeroconf** counts unconfirmed funds toward settlement. **Fasttrack** can show completion to the customer before confirmation. Confirm the authenticated charge has `paid: true` before fulfillment. Consider the risk that a pending transaction can disappear.
5. Under advanced options, select an administrator-created style, an HTTPS completion link and an optional webhook. Only use a webhook origin the instance administrator has explicitly approved. The parent prompts for confirmation before opening another tab.

Admin styling supports bounded local CSS rules such as `#custom-css .text-h4 { color: #b94a28 }`. The renderer applies recognized foreground, background, font, spacing, border, alignment and shadow declarations to matching elements. Remote resources, imports, scriptable CSS, arbitrary style elements and nested rules are unsupported. Use Quasar colors such as `#custom-css { --q-primary: #2164ae }` to style controls. Themes follow payment tab and status changes. Direct customization of the QR graphic is disabled to keep it readable.

## Export charges and payment codes

- From the charges menu, choose **Export to CSV**. The parent quotes and escapes spreadsheet cells. More than 10,000 rows or 1 MiB of table data causes the export to split into numbered files. Cancel a confirmation to stop exporting. The webhook column records whether a webhook is set and omits the private URL.
- On a public payment page, select a payment tab and use the download icon to save a PNG, print a PDF or copy standalone SVG source. Approve the new `ext.download` permission when installing or updating Checkout.
- The public route `GET /api/v1/ext/checkout/charge/qr/{charge_id}/{kind}/{format}` regenerates the payment code from that charge. Use `ln`, `btc` or `uqr` and `png` or `pdf`. Only available methods of an active charge can be exported. A saved QR does not update when the charge settles or expires.

## API and payment handling

See [config.json](config.json) for routes and policies. Account requests use an LNbits bearer token. Example JSON for `POST /api/v1/ext/checkout/charge` follows.

```json
{"lnbitswallet":"YOUR_WALLET_ID","name":"Market stall","description":"Coffee","amount":100,"time":15}
```

For Bitcoin, pass `onchainwallet` as `core:WALLET_ID` or a compatible WASM Watchonly ID. For fiat, supply `currency` and `currency_amount`. The response contains a charge ID. Send customers to `/ext/checkout/ID`. Merchants verify payment at `GET /api/v1/ext/checkout/charge/ID`. Public charge status omits wallet IDs, delivery metadata, private extra fields and the checkout status token. Charge and theme lists support `limit` and `offset`.

Checkout records reservations before requesting addresses or invoices. Inspect incomplete reservations against wallet history before replacing a charge. An incoming Lightning event must match the source, wallet, hash, status and positive millisatoshi amount. The component independently checks stored incoming status. The per-user job checks a bounded batch of pending charges each minute and rotates the queue before contacting services. A pending on-chain transfer remains tracked past expiry. WebSocket messages only trigger a fresh API read.

Webhook delivery uses the selected GET or POST method with JSON, a stable `Idempotency-Key` per balance transition and an atomic claim before transmission. Treat pending updates as informational. Check the authenticated status and deduplicate callbacks before fulfilling orders. After a lost acknowledgement or failed response, check the merchant logs before confirming a manual retry. Use the dashboard or `POST /api/v1/ext/checkout/charge/webhook/ID` with `confirmed_undelivered` set to true. A successful delivery cannot be blindly replayed. Keep completion links and callback credentials private.

## Permissions

- Storage read, write and transactions isolate merchant records and reserve state changes. Public storage reads expose only approved shared settings and themes.
- Wallet listing, saved-source invoice creation and incoming status bind invoices to owned wallets. Basic utilities check BOLT11 details and provide exchange rates.
- On-chain receive and payment read reserve fresh addresses and verify bound status tokens.
- Extension API access is restricted to Watchonly reads for the logged-in user. HTTPS requests are restricted to approved origins. Add only required explorer and webhook origins during permission review.
- A per-user schedule reconciles pending payments. WebSocket publish and subscribe provide refresh notifications. No outgoing payment permission is requested.

## Build and verification

Dependencies include Rust 1.96.1, Node 24 and Python 3.12. Prepare separate checkouts at the commits pinned in [CI](.github/workflows/ci.yml). Point the four source variables at absolute paths. The original source trees are read via git archive.

```sh
export LNBITS_CORE_PATH=/path/to/lnbits
export LNBITS_REGISTRY_PATH=/path/to/lnbits-extensions-wasm
export SATSPAY_SOURCE=/path/to/satspay
export WATCHONLY_SOURCE=/path/to/watchonly
export PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
(cd "$LNBITS_CORE_PATH" && uv sync --locked && npm ci && npx playwright install chromium)
rustup target add wasm32-wasip2
npm ci --ignore-scripts
make check
make package
make test-integration
```

The tests install the actual ZIP into a disposable host, exercise two accounts and FakeWallet, simulate explorer, exchange and callback responses, and run Playwright against both versions. Results use synthetic data. No live wallets, exchanges, public mempool, production WooCommerce sites or merchant endpoints were exercised. Edit the sources under `dev/` and rebuild the precompiled frontend.

## Release gate

Resolve the [blockers](BLOCKERS.md), repeat parity tests and obtain green main CI before tagging `v0.1.0` on the verified commit. Tag CI installs the generated ZIP and passes that same ZIP and SHA256SUMS to the release job. Verify anonymous downloads and the hashes before considering registry submission.

The bridge and installer harness are adapted from [Sat Pool](https://github.com/lnbits/satpool) under the same [MIT license](LICENSE).
