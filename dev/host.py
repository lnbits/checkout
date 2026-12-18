"""Exercise the actual LNbits extension manager in a disposable FakeWallet server."""

import asyncio
import hashlib
import json
import os
from pathlib import Path
import secrets
import socket
import sys
import tempfile
from zipfile import ZipFile

import httpx
import uvicorn

ROOT = Path(__file__).resolve().parents[1]
CORE = Path(os.environ["LNBITS_CORE_PATH"]).resolve()
CONFIG = json.loads((ROOT / "config.json").read_text())
EXT, VERSION = CONFIG["id"], CONFIG["version"]
ZIP = ROOT / "dist" / f"{EXT}-{VERSION}.zip"
REGISTRY = "https://raw.githubusercontent.com/lnbits/lnbits-extensions-wasm/main/extensions-dev.json"
PUBLISHED = os.getenv("TEST_PUBLISHED") == "1"
SOURCE = REGISTRY if PUBLISHED else "https://fixtures.invalid/extensions-dev.json"


ORIGINAL = os.getenv("SATSPAY_SOURCE")
ORIGINAL_MANIFEST = "https://fixtures.invalid/python.json"


def local_artifacts():
    """Only substitute external fixture bytes. The installer checks the digest."""
    from lnbits.core.models import extensions
    from wasmtime import Engine
    from wasmtime.component import Component

    with ZipFile(ZIP) as archive:
        engine = Engine()
        module = Component(engine, archive.read(f"{EXT}/" + CONFIG["wasm"]["module"]))
        exports = module.type.exports(engine)
        for export in CONFIG["wasm"]["exports"]:
            assert export["name"] in exports, export
    archive_url = f"https://fixtures.invalid/{ZIP.name}"
    details_url = "https://fixtures.invalid/config.json"
    release = dict(
        CONFIG,
        archive=archive_url,
        details_link=details_url,
        hash=hashlib.sha256(ZIP.read_bytes()).hexdigest(),
        repo=f"https://github.com/lnbits/{EXT}",
    )

    metadata = {SOURCE: {"extensions": [release]}, details_url: CONFIG}
    archives = {archive_url: ZIP}
    import subprocess

    metadata[ORIGINAL_MANIFEST] = {"extensions": []}
    for name, source, rev in [
        ("satspay", ORIGINAL, "0c4b222ac940a9e3a72a8c4ff43c6b26cab8847e"),
        (
            "watchonly",
            os.environ["WATCHONLY_SOURCE"],
            "e2fa4c7fe631c3447469c6d08cfb969c7ed294ac",
        ),
    ]:
        if not source:
            continue
        output = Path(os.environ["LNBITS_DATA_FOLDER"]) / (name + ".zip")
        subprocess.run(
            [
                "git",
                "-C",
                source,
                "archive",
                "--format=zip",
                "--prefix=" + name + "/",
                "-o",
                str(output),
                rev,
            ],
            check=True,
        )
        with ZipFile(output) as archive:
            original = json.loads(archive.read(name + "/config.json"))
        remote = f"https://fixtures.invalid/{name}.zip"
        archives[remote] = output
        metadata[ORIGINAL_MANIFEST]["extensions"].append(
            dict(
                original,
                id=name,
                repo=f"https://github.com/lnbits/{name}",
                archive=remote,
                hash=hashlib.sha256(output.read_bytes()).hexdigest(),
            )
        )

    async def fetch(url, error_msg):
        return metadata[url]

    async def download(url, save_path):
        save_path.write_bytes(archives[url].read_bytes())

    extensions.extension_metadata_get = fetch
    extensions.download_url_async = download


async def run_tests(base):
    manager = "/api/v1/extension"
    endpoint = f"{manager}/{EXT}"
    async with httpx.AsyncClient(base_url=base, timeout=90, trust_env=False) as api:
        password = secrets.token_hex(18)
        login = await api.put(
            "/api/v1/auth/first_install",
            json={
                "username": "extension_admin",
                "password": password,
                "password_repeat": password,
                "first_install_token": "",
            },
        )
        token = login.raise_for_status().json()["access_token"]
        api.headers["Authorization"] = f"Bearer {token}"
        releases = (await api.get(endpoint + "/releases")).raise_for_status().json()
        matches = [
            r
            for r in releases
            if r["version"] == VERSION and r["source_repo"] == SOURCE
        ]
        assert len(matches) == 1, releases
        release = matches[0]
        assert release["hash"] == hashlib.sha256(ZIP.read_bytes()).hexdigest()
        assert {p["id"] for p in release["permissions"]} == {
            p["id"] for p in CONFIG["permissions"]
        }
        for permission in release["permissions"]:
            if permission["id"] == "http.request":
                permission["policies"].append({"host": "https://shop.example"})
        response = await api.post(
            manager,
            json={
                "ext_id": EXT,
                "archive": release["archive"],
                "source_repo": SOURCE,
                "version": VERSION,
                "permissions": release["permissions"],
            },
        )
        if response.is_error:
            raise RuntimeError(
                f"Install failed ({response.status_code}) {response.text[:400]}"
            )
        for action in ("deactivate", "activate", "enable"):
            result = await api.put(f"{endpoint}/{action}")
            assert result.raise_for_status().json()["success"], action
        print("Verified installation, permissions and reactivation", EXT, flush=True)
        from contextlib import asynccontextmanager
        from lnbits.utils import safe_http
        from lnbits.core.wasm_ext.api import utils
        from lnbits.core.wasm_ext.api.models import (
            HttpRequest,
            CreateInvoiceRequest,
            CreateInvoicePublicRequest,
        )
        from lnbits.core.wasm_ext.client import http
        from lnbits.core.crud.scheduler import get_scheduled_jobs_paginated
        from lnbits.core.wasm_ext.wasm.scheduler import dispatch_wasm_schedule
        from lnbits.core.wasm_ext.wasm.events import dispatch_wasm_invoice_paid
        from lnbits.core.crud.payments import get_standalone_payment
        from lnbits.utils.onchain import new_mnemonic, wallet_descriptor
        from lnbits.core.services import onchain
        from lnbits.core.crud.wallets import (
            create_wallet,
            get_onchain_wallet,
            init_onchain_wallet_state,
        )
        from lnbits.core.models.wallets import WalletType
        from lnbits.core.crud.onchain import get_address, update_address_snapshot
        from lnbits.core.models.onchain import Snapshot
        from lnbits.core.db import db
        from lnbits.settings import settings
        from unittest.mock import AsyncMock
        import time
        from bolt11 import decode

        @asynccontextmanager
        async def offline_socket(*args, **kwargs):
            await asyncio.Event().wait()
            yield

        safe_http.safe_websocket = offline_socket

        # Test the real (unpatched) transport and dispatcher restrictions.
        from lnbits.core.crud.extensions import get_installed_extension
        from lnbits.core.wasm_ext.api.permissions import (
            validate_wasm_extension_permissions,
        )
        from lnbits.core.models.extensions import ExtensionPermission
        from copy import deepcopy

        candidate = deepcopy(CONFIG)
        candidate["events"]["onWebSocket"] = "socket-event"
        candidate["wasm"]["exports"].append(
            dict(name="socket-event", visibility="event", sync=True)
        )
        candidate["permissions"].append({"id": "websocket.connect"})
        installed = await get_installed_extension(EXT)
        grants = [
            ExtensionPermission.model_validate(p) for p in candidate["permissions"]
        ]
        try:
            validate_wasm_extension_permissions(installed, grants, candidate)
        except ValueError as exc:
            assert "admin-only" in str(exc)
        else:
            raise AssertionError("Unexpected multi-user outbound socket grant")
        print(
            "BLOCKED websocket.connect in multi-user extension, event export declared",
            flush=True,
        )
        for scheme in ("http", "https"):
            origin = scheme + "://127.0.0.1:18399"
            try:
                await http.send_extension_http_request(
                    "checkout",
                    [{"host": origin}],
                    HttpRequest(url=origin + "/api/blocks", method="GET"),
                )
            except PermissionError:
                continue
            raise AssertionError("Private request allowed")
        for model in (CreateInvoiceRequest, CreateInvoicePublicRequest):
            assert "expiry" in model.model_fields
        print(
            "PASS private explorers rejected and invoice lifetime supported",
            flush=True,
        )
        # Keep legacy SatsPay comparison captures offline.
        @asynccontextmanager
        async def offline_socket(*args, **kwargs):
            await asyncio.Event().wait()
            yield

        safe_http.safe_websocket = offline_socket
        for name in (["watchonly", "satspay"] if ORIGINAL else ["watchonly"]):
            original = (
                (await api.get(manager + "/" + name + "/releases"))
                .raise_for_status()
                .json()[0]
            )
            result = await api.post(
                manager,
                json=dict(
                    ext_id=name,
                    source_repo=ORIGINAL_MANIFEST,
                    version=original["version"],
                    archive=original["archive"],
                ),
            )
            result.raise_for_status()
            (await api.put(manager + "/" + name + "/enable")).raise_for_status()
        folder = Path(os.environ["LNBITS_DATA_FOLDER"])
        mode = folder / "fault"

        def fault():
            return mode.read_text() if mode.exists() else ""

        def txs(address, confirmed, pending):
            return [
                dict(
                    txid=digit * 64,
                    status={
                        "confirmed": settled,
                        "block_height": 100 if settled else None,
                    },
                    vout=[dict(scriptpubkey_address=address, value=amount)],
                )
                for digit, settled, amount in [
                    ("a", True, confirmed),
                    ("b", False, pending),
                ]
                if amount
            ]

        @asynccontextmanager
        async def stream(self, method, url, **kwargs):
            if url.startswith("https://mempool.space/api/address/"):
                address = url.split("/")[-2]
                yield httpx.Response(
                    200,
                    json=txs(
                        address,
                        0 if fault() == "pending" else 100,
                        100 if fault() == "pending" else 0,
                    ),
                )
                return
            assert url == "https://shop.example/callback/fixture"
            headers = kwargs["headers"]
            data = json.loads(kwargs["content"])
            assert {
                "webhook",
                "wallet_id",
                "lnbitswallet",
                "token",
                "payment_request",
            }.isdisjoint(data)
            # WooCommerce checks with merchant credentials before acknowledging.
            checked = await api.get(
                "/api/v1/ext/checkout/charge/" + data["id"], timeout=4
            )
            assert checked.raise_for_status().json()["paid"] is data["paid"]
            with (folder / "calls").open("a") as out:
                print(
                    json.dumps([method, headers["Idempotency-Key"], data["paid"]]),
                    file=out,
                )
            if fault() == "unknown":
                raise httpx.ReadTimeout("Lost delivery acknowledgement")
            yield httpx.Response(503 if fault() == "failed" else 200, json={})

        http.SafeHttpClient.stream = stream
        utils.get_fiat_rate_and_price_satoshis = AsyncMock(return_value=(1600, 62500))
        settings.lnbits_allow_onchain_payments = True
        onchain.onchain_key_status = AsyncMock(
            return_value=onchain.OnchainKeyStatus(
                configured=True, backup_confirmed=True
            )
        )
        user_id = (await api.get("/api/v1/auth")).raise_for_status().json()["id"]
        wallet = await create_wallet(
            user_id=user_id,
            wallet_type=WalletType.ONCHAIN,
            onchain_network="Mainnet",
            wallet_name="Shop BTC",
        )
        wallet = await get_onchain_wallet(wallet.id)
        assert wallet
        wallet.onchain_wallet_kind = "watch"
        wallet.onchain_meta.masterpub = wallet_descriptor(new_mnemonic(), "Mainnet")[0]
        wallet = await init_onchain_wallet_state(wallet)
        watch = await api.post(
            "/watchonly/api/v1/wallet",
            json=dict(
                title="Bitcoin",
                masterpub=wallet_descriptor(new_mnemonic(), "Mainnet")[0],
            ),
        )
        watch.raise_for_status()
        print("PASS isolated core and Watchonly wallets", flush=True)
        process = await asyncio.create_subprocess_exec(
            "node",
            "dev/test.mjs",
            cwd=ROOT,
            env=dict(
                os.environ,
                LNBITS_CORE_PATH=str(CORE),
                BASE_URL=base,
                ADMIN_TOKEN=token,
            ),
        )
        command = folder / "command"
        while process.returncode is None:
            await asyncio.sleep(0.05)
            if not command.exists():
                continue
            action = command.read_text()
            if action.startswith("scan:"):
                _, address, sat, pending, age = action.split(":")
                addr = await get_address(address)
                assert addr and addr.walet_id == wallet.id
                stamp = int(time.time()) - int(age)
                await update_address_snapshot(
                    Snapshot(
                        address_id=addr.id,
                        transactions=txs(address, int(sat), int(pending)),
                        utxos=[],
                        checked_at=stamp,
                    ),
                    amount=0,
                )
                wallet.onchain_meta.sync_checked_at = stamp
                await db.execute(
                    "UPDATE wallets SET onchain_meta = :meta WHERE id = :id",
                    {"id": wallet.id, "meta": wallet.onchain_meta.model_dump_json()},
                )
            elif action == "recover":
                jobs = await get_scheduled_jobs_paginated("extension:checkout", user_id)
                assert jobs.total == 1 and jobs.data[0].handler == "recover"
                await dispatch_wasm_schedule(jobs.data[0])
            elif action.startswith("expiry:"):
                _, hash1, hash2 = action.split(":")
                if hash1:
                    legacy = decode(
                        (await get_standalone_payment(hash1, incoming=True)).bolt11
                    )
                    assert legacy.expiry == 900
                guest = decode(
                    (await get_standalone_payment(hash2, incoming=True)).bolt11
                )
                assert guest.expiry == 900
                print("PASS 900-second signed Lightning invoice", flush=True)
            else:
                invoice = await get_standalone_payment(action, incoming=True)
                assert invoice and invoice.success
                await dispatch_wasm_invoice_paid(invoice)
                await dispatch_wasm_invoice_paid(invoice)
            command.unlink()
        if await process.wait():
            raise RuntimeError("Integration or Playwright test failed")


async def test_server(data):
    with socket.socket() as sock:
        sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        sock.bind(("127.0.0.1", int(os.getenv("TEST_PORT", "0"))))
        port = sock.getsockname()[1]
        base = f"http://127.0.0.1:{port}"
        os.environ.update(
            HOST="127.0.0.1",
            PORT=str(port),
            LNBITS_BASEURL=base,
            LNBITS_BACKEND_WALLET_CLASS="FakeWallet",
            LNBITS_ADMIN_UI="true",
            LNBITS_ALLOW_NEW_ACCOUNTS="true",
            LNBITS_DATA_FOLDER=data,
            LNBITS_DATABASE_URL="",
            LNBITS_EXTENSIONS_PATH=data,
            LNBITS_WASM_EXTENSIONS_PATH=f"{data}/wasm_extensions",
            LNBITS_EXTENSIONS_MANIFESTS=json.dumps([ORIGINAL_MANIFEST]),
            LNBITS_EXTENSIONS_DEFAULT_INSTALL="[]",
            LNBITS_WASM_EXTENSIONS_MANIFESTS=json.dumps([SOURCE]),
            AUTH_HTTPS_ONLY="false",
            DEBUG="false",
            LNBITS_ENABLE_LOG_TO_FILE="false",
        )
        os.chdir(CORE)
        sys.path.insert(0, str(CORE))
        from loguru import logger

        # Do not publish even synthetic invoice identifiers to CI logs.
        logger.disable("lnbits")
        from lnbits.app import create_app
        from lnbits.settings import settings

        assert Path(settings.lnbits_path).resolve() == CORE / "lnbits"
        assert settings.lnbits_backend_wallet_class == "FakeWallet"
        if not PUBLISHED:
            local_artifacts()
        server = uvicorn.Server(uvicorn.Config(create_app(), log_level="warning"))
        serving = asyncio.create_task(server.serve(sockets=[sock]))
        try:
            async with asyncio.timeout(90):
                while not server.started:
                    if serving.done():
                        raise RuntimeError("Core failed to start")
                    await asyncio.sleep(0.05)
            await run_tests(base)
        finally:
            server.should_exit = True
            await asyncio.wait_for(serving, 15)


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as data:
        asyncio.run(test_server(data))
