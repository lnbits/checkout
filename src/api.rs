pub use crate::settlement::{record_payment, recover, refresh, resend};
use crate::{
    Result,
    charge::{Charge, Request, https, theme_css},
    host::*,
    lnbits::extension::{host as wit, onchain, utils_currencies as fiat},
    settlement::{load, save},
};
use serde_json::{Value, json};

pub fn enabled(_: Value) -> Result {
    Ok(json!({"message":"Checkout API enabled."}))
}
pub fn list_wallets(_: Value) -> Result {
    let list: Vec<_> = wallets("lightning")
        .into_iter()
        .filter(|w| w.receiving_ready)
        .map(|w| json!({"id":w.id,"name":w.name}))
        .collect();
    Ok(json!({"wallets":list,"currencies":fiat::list_currencies().currencies}))
}
pub fn onchain_wallets(_: Value) -> Result {
    Ok(Value::Array(wallets("onchain").into_iter().map(|w|json!({"id":w.id,"name":w.name,"network":w.onchain_network,"status":if w.receiving_ready{"ready"}else{"setup"}})).collect()))
}
pub fn watch_wallets(_: Value) -> Result {
    let settings = settings(Value::Null)?;
    let network = key(&settings, "network")?;
    let rows = watch(&format!("wallet?network={network}"))?;
    Ok(Value::Array(
        rows.as_array()
            .ok_or("Watchonly unavailable.")?
            .iter()
            .filter(|w| w["network"] == network)
            .map(|w| json!({"id":w["id"],"title":w["title"]}))
            .collect(),
    ))
}
pub fn create_charge(input: Value) -> Result {
    let mut r = Request::validate(input)?;
    if !r.currency.is_empty() {
        if !fiat::list_currencies().currencies.contains(&r.currency) {
            return Err("Unsupported currency.");
        }
        r.convert(
            fiat::rate(&fiat::CurrencyRequest {
                currency: r.currency.clone(),
            })
            .rate,
        )?;
    }
    if !r.lnbitswallet.is_empty()
        && !wallets("lightning")
            .iter()
            .any(|w| w.id == r.lnbitswallet && w.receiving_ready)
    {
        return Err("Select an available Lightning wallet.");
    }
    let config = settings(Value::Null)?;
    let network = key(&config, "network")?;
    if let Some(wallet) = r.onchainwallet.strip_prefix("core:") {
        if !wallets("onchain").iter().any(|w| {
            w.id == wallet && w.receiving_ready && w.onchain_network.as_deref() == Some(network)
        }) {
            return Err("Select a receiving wallet on this network. Check setup and backup.");
        }
    } else if !r.onchainwallet.is_empty() {
        let w = watch(&format!("wallet/{}", r.onchainwallet))?;
        if w["id"] != r.onchainwallet
            || w["network"] != network
            || watch("config")?["network"] != network
        {
            return Err("Watchonly network mismatch.");
        }
    }
    if !r.custom_css.is_empty() && shared("themes", &r.custom_css)?.is_null() {
        return Err("Unknown theme.");
    }
    ensure_job()?;
    let mut c = Charge {
        id: id("c"),
        created: now(),
        request: r,
        network: network.into(),
        ..Default::default()
    };
    // Claim a unique operation before any address or Lightning side effect.
    transaction(|tx| {
        if exists_in("charges", &c.id, Some(tx)) {
            return Err("Charge already reserved.");
        }
        save(&c, "reserved", tx)
    })?;
    if !c.request.onchainwallet.is_empty() {
        if let Some(wallet) = c.request.onchainwallet.strip_prefix("core:") {
            let res = onchain::reserve_address(&onchain::ReserveRequest {
                wallet_id: wallet.into(),
                source_id: c.id.clone(),
                checkout_id: c.id.clone(),
            });
            if res.network != network || res.status_token.is_empty() {
                return Err("Unexpected address network.");
            }
            c.onchainaddress = res.address;
            c.token = res.status_token;
        } else {
            let res = watch(&format!("address/{}", c.request.onchainwallet))?;
            if res["wallet"] != c.request.onchainwallet {
                return Err("Unexpected Watchonly wallet.");
            }
            c.onchainaddress = key(&res, "address")?.into();
        }
        if !(14..=90).contains(&c.onchainaddress.len())
            || !c.onchainaddress.bytes().all(|b| b.is_ascii_alphanumeric())
        {
            return Err("Invalid receiving address.");
        }
        transaction(|tx| {
            if exists_in("addresses", &c.onchainaddress, Some(tx)) {
                return Err("Address already reserved.");
            }
            set_in(
                "addresses",
                &json!({"id":c.onchainaddress,"charge_id":c.id}),
                Some(tx),
            )?;
            save(&c, "reserved", tx)
        })?;
    }
    if !c.request.lnbitswallet.is_empty() {
        let (hash, request, _) = invoice(
            &c.id,
            c.request.amount,
            "sat",
            &c.request.description,
            (c.request.time * 60) as u32,
        )?;
        c.payment_hash = hash;
        c.payment_request = request;
    }
    c.ready = true;
    transaction(|tx| save(&c, "pending", tx))?;
    c.merchant()
}
pub fn charges(v: Value) -> Result {
    let mut q = v;
    q["sortby"] = json!("created_at");
    q["direction"] = json!("desc");
    let list = page("charges", json!({}), &q, &["created_at"], None)?;
    let charges = list["data"]
        .as_array()
        .ok_or("Invalid list.")?
        .iter()
        .map(|r| crate::settlement::decode(r)?.merchant())
        .collect::<Result<Vec<_>>>()?;
    Ok(Value::Array(charges))
}
pub fn public_charge(v: Value) -> Result {
    let c = load(key(&v, "charge_id")?, None)?;
    let mut view = c.public()?;
    view["mempool_url"] = settings(Value::Null)?["mempool_url"].clone();
    if !c.request.custom_css.is_empty() {
        view["style"] = shared("themes", &c.request.custom_css)?["custom_css"].clone();
    }
    Ok(view)
}
pub fn charge(v: Value) -> Result {
    load(key(&v, "charge_id")?, None)?.merchant()
}
pub fn delete_charge(v: Value) -> Result {
    let id = key(&v, "charge_id")?;
    transaction(|tx| {
        let c = load(id, Some(tx))?;
        if matches!(c.delivery.as_str(), "queued" | "unknown") || (c.pending > 0 && !c.paid) {
            return Err("Reconcile pending activity before deleting.");
        }
        // Retain the address tombstone so a later charge can never reuse it.
        remove("charges", id, tx)
    })?;
    Ok(Value::Null)
}
pub fn public_settings(_: Value) -> Result {
    let s = settings(Value::Null)?;
    Ok(json!({"network":s["network"],"mempool_url":s["mempool_url"]}))
}
pub fn settings(_: Value) -> Result {
    let s = shared("preferences", "global")?;
    if s.is_null() {
        return Ok(defaults());
    }
    Ok(
        json!({"webhook_method":s["webhook_method"],"mempool_url":s["mempool_url"],"network":s["network"],"mempool_allow_private_ips":false}),
    )
}
pub fn reset_settings(_: Value) -> Result {
    save_settings(defaults())
}
pub fn save_settings(v: Value) -> Result {
    let network = key(&v, "network")?;
    let method = key(&v, "webhook_method")?;
    let base = key(&v, "mempool_url")?.trim_end_matches('/');
    let url = https(base)?;
    let path = match network {
        "Mainnet" => "",
        "Testnet" => "/testnet",
        "Testnet4" => "/testnet4",
        _ => return Err("Unknown network."),
    };
    if url.query().is_some()
        || !matches!(method, "GET" | "POST")
        || v["mempool_allow_private_ips"] == true
        || matches!(url.host_str(), Some("mempool.space" | "www.mempool.space"))
            && url.path().trim_end_matches('/') != path
    {
        return Err("Check network, public mempool origin and webhook method.");
    }
    set(
        "preferences",
        &json!({"id":"default","scope":"global","network":network,"webhook_method":method,"mempool_url":base}),
    )?;
    settings(Value::Null)
}
pub fn themes(v: Value) -> Result {
    let mut rows = page("themes", json!({}), &v, &["id"], None)?["data"].take();
    for row in rows.as_array_mut().ok_or("Invalid themes.")? {
        row["css_id"] = row["id"].clone();
    }
    Ok(rows)
}
pub fn create_theme(v: Value) -> Result {
    write_theme(&v, &id("style"))
}
pub fn update_theme(v: Value) -> Result {
    let id = key(&v, "css_id")?;
    get::<Value>("themes", id)?;
    write_theme(&v, id)
}
pub fn delete_theme(v: Value) -> Result {
    let id = key(&v, "css_id")?;
    get::<Value>("themes", id)?;
    transaction(|tx| remove("themes", id, tx))?;
    Ok(Value::Null)
}
fn write_theme(v: &Value, id: &str) -> Result {
    let css = v["custom_css"].as_str().ok_or("Missing CSS.")?;
    theme_css(css)?;
    let title = key(v, "title")?;
    set(
        "themes",
        &json!({"id":id,"scope":id,"title":title,"custom_css":css}),
    )?;
    Ok(json!({"css_id":id,"title":title,"custom_css":css}))
}
fn defaults() -> Value {
    json!({"network":"Mainnet","webhook_method":"GET","mempool_url":"https://mempool.space","mempool_allow_private_ips":false})
}
fn wallets(kind: &str) -> Vec<wit::UserWallet> {
    wit::list_user_wallets(&wit::WalletsRequest {
        wallet_type: Some(kind.into()),
    })
    .wallets
}
fn watch(path: &str) -> Result {
    let res = wit::extension_api_request(&wit::ExtensionRequest {
        extension_id: "watchonly".into(),
        method: "GET".into(),
        path: format!("/api/v1/{path}"),
        body: None,
    });
    if res.status_code != 200 {
        return Err("Watchonly wallet unavailable.");
    }
    serde_json::from_str(&res.body).map_err(|_| "Invalid Watchonly response.")
}
pub fn rate(v: Value) -> Result {
    let currency = key(&v, "currency")?.to_owned();
    if !fiat::list_currencies().currencies.contains(&currency) {
        return Err("Unsupported currency.");
    }
    Ok(json!({"rate":fiat::rate(&fiat::CurrencyRequest{currency}).rate}))
}
