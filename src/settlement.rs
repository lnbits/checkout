use crate::{
    Result,
    api::settings,
    charge::{Charge, sum_outputs},
    host::*,
    lnbits::extension::{host as wit, onchain},
};
use serde_json::{Value, json};

pub fn load(id: &str, tx: Option<&str>) -> Result<Charge> {
    decode(&get_in("charges", id, tx)?)
}
pub fn decode(row: &Value) -> Result<Charge> {
    let c: Charge = serde_json::from_str(row["state"].as_str().ok_or("Missing charge state.")?)
        .map_err(|_| "Invalid charge state.")?;
    if c.id != row["id"] || c.request.lnbitswallet != row["wallet_id"] {
        return Err("Inconsistent charge.");
    }
    Ok(c)
}
pub fn save(c: &Charge, work: &str, tx: &str) -> Result<()> {
    set_in(
        "charges",
        &json!({"id":c.id,"wallet_id":c.request.lnbitswallet,"state":json!(c).to_string(),"created_at":c.created,"checked_at":now(),"work":work}),
        Some(tx),
    )
}
pub fn record_payment(event: Value) -> Result {
    let mut c = load(key(&event["extra"], "source_id")?, None)?;
    if !c.accepts(&event) {
        return Err("Payment event did not match the saved invoice.");
    }
    reconcile(&mut c, true)?;
    Ok(Value::Null)
}
pub fn refresh(v: Value) -> Result {
    let mut c = load(key(&v, "charge_id")?, None)?;
    reconcile(&mut c, false)?;
    c.merchant()
}
pub fn resend(v: Value) -> Result {
    let mut c = load(key(&v, "charge_id")?, None)?;
    deliver(&mut c, v["confirmed_undelivered"] == true)?;
    c.merchant()
}
pub fn recover(_: Value) -> Result {
    for work in ["queued", "pending"] {
        let batch = page(
            "charges",
            json!({"work":work}),
            &json!({"limit":8,"sortby":"checked_at"}),
            &["checked_at"],
            None,
        )?;
        for row in batch["data"].as_array().ok_or("Invalid recovery page.")? {
            let mut c = decode(row)?;
            // Rotate first. An unavailable provider can trap the whole callback.
            transaction(|tx| save(&c, work, tx))?;
            if work == "queued" {
                deliver(&mut c, false)?;
            } else if now() >= c.expires() && c.pending == 0 {
                reconcile(&mut c, true)?;
                if !c.paid {
                    transaction(|tx| save(&c, "expired", tx))?;
                }
            } else {
                reconcile(&mut c, false)?;
            }
        }
    }
    Ok(Value::Null)
}

fn reconcile(c: &mut Charge, invoice_only: bool) -> Result<()> {
    if !c.ready {
        return Err("Unresolved charge reservation.");
    }
    let mut changed = false;
    if !c.paid && !c.payment_hash.is_empty() {
        let status = invoice_status(&c.payment_hash, &c.id);
        if status.paid && !status.pending && !status.failed {
            if u64::try_from(status.amount_msat).ok() != c.request.amount.checked_mul(1000) {
                return Err("Incorrect Lightning settlement amount.");
            }
            changed = c.credit(c.request.amount, 0, true)?;
        }
    }
    if !c.paid && !invoice_only && !c.onchainaddress.is_empty() {
        let (confirmed, unconfirmed, ids) = chain(c)?;
        changed = c.credit(confirmed, unconfirmed, false)?;
        c.txids = ids;
    }
    if changed {
        transaction(|tx| {
            let previous = load(&c.id, Some(tx))?;
            if previous.paid || previous.revision + 1 != c.revision {
                return Err("Concurrent settlement.");
            }
            save(
                c,
                if c.delivery == "queued" {
                    "queued"
                } else {
                    next(c)
                },
                tx,
            )
        })?;
        signal(&c.id);
    }
    if c.delivery == "queued" {
        deliver(c, false)?;
    }
    Ok(())
}
fn chain(c: &Charge) -> Result<(u64, u64, Vec<String>)> {
    if let Some(wallet) = c.request.onchainwallet.strip_prefix("core:") {
        let status = onchain::payment_status(&onchain::StatusRequest {
            wallet_id: wallet.into(),
            source_id: c.id.clone(),
            checkout_id: c.id.clone(),
            address: c.onchainaddress.clone(),
            status_token: Some(c.token.clone()),
        });
        if status.confirmed_sat.checked_add(status.unconfirmed_sat) != Some(status.received_sat) {
            return Err("Inconsistent chain status.");
        }
        return Ok((status.confirmed_sat, status.unconfirmed_sat, vec![]));
    }
    let cfg = settings(Value::Null)?;
    if c.network != cfg["network"] {
        return Err("Restore the original Watchonly network.");
    }
    let base = key(&cfg, "mempool_url")?;
    let res = wit::http_request(&wit::HttpInput {
        method: "GET".into(),
        url: format!("{base}/api/address/{}/txs", c.onchainaddress),
        headers: vec![],
        body: None,
        response_encoding: None,
    });
    if res.status_code != 200 {
        return Err("Cannot check Watchonly transactions.");
    }
    let data: Value = serde_json::from_str(&res.body).map_err(|_| "Invalid explorer response.")?;
    sum_outputs(&c.onchainaddress, &data)
}
fn deliver(c: &mut Charge, retry: bool) -> Result<()> {
    let method = key(&settings(Value::Null)?, "webhook_method")?.to_owned();
    let mut payload = c.merchant()?;
    // Do not change the body on retry or include previous delivery responses.
    let mut extra: Value = serde_json::from_str(&c.request.extra).unwrap_or(json!({}));
    extra["txids"] = json!(c.txids);
    extra["payment_method"] = json!(c.method);
    payload["extra"] = json!(extra.to_string());
    for name in [
        "webhook",
        "lnbitswallet",
        "onchainwallet",
        "completelink",
        "payment_request",
        "delivery",
    ] {
        payload
            .as_object_mut()
            .ok_or("Unexpected charge.")?
            .remove(name);
    }
    transaction(|tx| {
        let saved = load(&c.id, Some(tx))?;
        if saved.revision != c.revision || saved.delivery != c.delivery {
            return Err("Stale delivery claim.");
        }
        c.claim(retry)?;
        save(c, next(c), tx)
    })?;
    let res = wit::http_request(&wit::HttpInput {
        method,
        url: c.request.webhook.clone(),
        headers: vec![
            ("Content-Type".into(), "application/json".into()),
            (
                "Idempotency-Key".into(),
                format!("checkout-{}-{}", c.id, c.revision),
            ),
        ],
        body: Some(payload.to_string()),
        response_encoding: None,
    });
    c.delivery = if (200..300).contains(&res.status_code) {
        "delivered"
    } else {
        "failed"
    }
    .into();
    transaction(|tx| save(c, next(c), tx))
}
fn next(c: &Charge) -> &'static str {
    if c.paid { "settled" } else { "pending" }
}
