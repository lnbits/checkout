# Compatibility findings

Verified against [dev e3a66e8035a8708cae1614312dadfe57cd26d21e](https://github.com/lnbits/lnbits/tree/e3a66e8035a8708cae1614312dadfe57cd26d21e). All checks run locally through `make test-integration` with the pinned Python source and FakeWallet. No core changes were made.

## BLOCKED · requested Lightning invoice lifetime

[Satspay charge creation](https://github.com/lnbits/satspay/blob/0c4b222ac940a9e3a72a8c4ff43c6b26cab8847e/crud.py#L57-L65) sets `expiry = time * 60`. Send a 15-minute, 100-sat charge through each extension. The Python invoice decodes to 900 seconds, and Checkout's saved-source invoice decodes to 3,600 seconds. The host [request models](https://github.com/lnbits/lnbits/blob/e3a66e8035a8708cae1614312dadfe57cd26d21e/lnbits/core/wasm_ext/api/models.py#L269-L325) expose no expiry. Both authenticated and saved-source [creation paths](https://github.com/lnbits/lnbits/blob/e3a66e8035a8708cae1614312dadfe57cd26d21e/lnbits/core/wasm_ext/api/host.py#L514-L615) construct invoices without it. Extra metadata cannot override the signed expiry.

UI expiration hides the QR. A previously copied invoice can still settle. Incoming events and owner checks can recognize payment after the page timer ends. Scheduling, sockets and public status do not change signed invoices. The smallest host addition is an optional bounded expiry in seconds in creation WIT, models and the call into core payment creation.

## BLOCKED · unchanged WooCommerce clients

The [merchant client](https://github.com/lnbits/woocommerce-payment-gateway/blob/061742c012e3bf58fab54f925c1e575c8e01ee2f/includes/lnbits_api.php#L21-L56) hardcodes `/satspay/api/v1/charge`, an invoice key, and the old public URL. The same key-only POST succeeds on Satspay with HTTP 200 and returns 401 on Checkout. Account bearer POSTs work. The Checkout route uses HTTP response mode for a direct charge body. Authenticated status reads can proceed during webhook delivery, matching the merchant's independent settlement check.

[Core routing](https://github.com/lnbits/lnbits/blob/e3a66e8035a8708cae1614312dadfe57cd26d21e/lnbits/core/wasm_ext/routes/api.py#L131-L161) provides account, public and administrative routes. The host mounts the guest API at `/api/v1/ext/checkout` and UI at `/ext/checkout`. Public owner context only locates existing guest records. It cannot authenticate merchant keys. The interactive extension bridge forwards a bearer token exclusively to approved extension targets. No key is accepted or relayed by Checkout. Events, schedules and sockets cannot provide caller identity for a new request.

Prefer a WooCommerce client update with configurable paths and account authorization. Transparent compatibility would require explicit conflict-checked route aliases and an invoice-key authentication mode limited to the authorized wallet and narrowly scoped operations. The tests reproduce the HTTP contract. They do not execute WordPress.

## BLOCKED · private explorer and real-time Watchonly subscription

Satspay has an administrator opt-in for one private mempool origin and path. In `dev/host.py` a GET with an explicit loopback origin policy fails for both HTTP and HTTPS before the test transport is substituted. [WASM HTTP](https://github.com/lnbits/lnbits/blob/e3a66e8035a8708cae1614312dadfe57cd26d21e/lnbits/core/wasm_ext/client/http.py#L33-L116) requires HTTPS, enforces network restrictions and supplies no `private_endpoint` to SafeHttpClient. This holds for owner, payment and scheduled requests. Public callers have no general outbound HTTP grant. Public HTTPS explorer polling works under the normal origin allowlist. Core addresses have an independent status path via fresh core scans.

[Outbound WebSocket access](https://github.com/lnbits/lnbits/blob/e3a66e8035a8708cae1614312dadfe57cd26d21e/lnbits/core/wasm_ext/api/outbound_websockets.py#L249-L270) requires an admin-only extension. The fixture adds an event export, handler and socket grant to a candidate manifest. Core rejects it as admin-only in `api/permissions.py` before connecting. See also the host tests `test_wasm_extension_http.py` and `test_wasm_outbound_websockets.py`. Making Checkout admin-only would exclude its merchants. Interactive Watchonly authorization works, including address reservations. Watchonly status refresh uses a per-owner minute schedule or a manual request. Checkout sockets notify browsers of state changes. They cannot receive trusted upstream mempool events. Satspay checks every 30 seconds in addition to listening for events.

A minimal host solution would be an explicitly approved administrator-controlled explorer endpoint with the existing private-destination protections, plus a shared event subscription limited to that endpoint for multi-user guests. Address status and history should remain owner-scoped. The application cannot widen network access safely.

## Other observed differences

- LNbits returns a single core wallet readiness flag. Setup and backup are both required before receiving, and only the original distinguishes the missing prerequisite. Core payment snapshots expose totals and freshness without transaction IDs. Watchonly history includes transaction IDs.
- The sandbox requires parent confirmation for external links, including the completion redirect. File download is limited to CSV. Users can copy the generated SVG. An inline stylesheet triggered a browser CSP violation under `routes/security.py`. The UI applies a local CSS subset and leaves QR content alone.
- The host header and menu remain outside the frame. Dialog overlays are confined to its content. Public IDs, invoices and corresponding QR patterns differ across fresh installations.
- Webhooks require explicit confirmation to retry, use a POST recovery action instead of a mutating GET, and never echo the callback URL. The original delivery response body is deliberately omitted.
