use crate::{Result, parse};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::collections::BTreeSet;
use url::{Host, Url};

const MAX_SAT: u64 = 2_100_000_000_000_000;

#[derive(Default, Serialize, Deserialize)]
#[serde(default)]
pub struct Request {
    pub lnbitswallet: String,
    pub onchainwallet: String,
    pub name: String,
    pub description: String,
    pub amount: u64,
    pub time: u64,
    pub currency: String,
    pub currency_amount: f64,
    pub zeroconf: bool,
    pub fasttrack: bool,
    pub webhook: String,
    pub completelink: String,
    pub completelinktext: String,
    pub custom_css: String,
    pub extra: String,
}
#[derive(Default, Serialize, Deserialize)]
pub struct Charge {
    pub id: String,
    pub request: Request,
    pub created: u64,
    pub network: String,
    pub onchainaddress: String,
    pub token: String,
    pub payment_hash: String,
    pub payment_request: String,
    pub balance: u64,
    pub pending: u64,
    pub paid: bool,
    pub delivery: String,
    pub revision: u64,
    pub method: String,
    pub txids: Vec<String>,
    pub ready: bool,
}

impl Request {
    pub fn validate(mut v: Value) -> Result<Self> {
        v.as_object_mut()
            .ok_or("Malformed charge.")?
            .retain(|_, x| !x.is_null() && x != "");
        for name in ["amount", "time", "currency_amount"] {
            if let Some(text) = v[name].as_str() {
                v[name] =
                    serde_json::from_str::<Value>(text).map_err(|_| "Invalid numeric amount.")?;
            }
        }
        let mut r: Self = parse(v)?;
        if r.time == 0
            || r.time > i32::MAX as u64 / 60
            || r.description.trim().is_empty()
            || r.description.len() > 512
            || r.name.len() > 128
            || r.completelinktext.len() > 128
            || r.extra.len() > 4096
        {
            return Err("Invalid description, duration or merchant information.");
        }
        if r.lnbitswallet.is_empty() && r.onchainwallet.is_empty() {
            return Err("Select a receiving wallet.");
        }
        if !r.lnbitswallet.is_empty() && r.time > 7 * 24 * 60 {
            return Err("Lightning charges must expire within seven days.");
        }
        if !r.onchainwallet.is_empty() {
            let id = r
                .onchainwallet
                .strip_prefix("core:")
                .unwrap_or(&r.onchainwallet);
            if id.is_empty()
                || id.len() > 128
                || !id
                    .bytes()
                    .all(|c| c.is_ascii_alphanumeric() || matches!(c, b'-' | b'_'))
            {
                return Err("Invalid on-chain wallet.");
            }
        }
        for dest in [&r.webhook, &r.completelink] {
            if !dest.is_empty() {
                https(dest)?;
            }
        }
        if !r.extra.is_empty()
            && !serde_json::from_str::<Value>(&r.extra).is_ok_and(|v| v.is_object())
        {
            return Err("Extra must be a JSON object.");
        }
        if r.completelinktext.is_empty() {
            r.completelinktext = "Back to Merchant".into();
        }
        if matches!(r.currency.as_str(), "sat" | "satoshis" | "SAT") {
            r.currency.clear();
        }
        if !r.currency.is_empty() {
            r.currency.make_ascii_uppercase();
            if r.currency.len() != 3
                || !r.currency.bytes().all(|c| c.is_ascii_uppercase())
                || !r.currency_amount.is_finite()
                || r.currency_amount <= 0.0
            {
                return Err("Invalid fiat amount.");
            }
        } else if !(1..=MAX_SAT).contains(&r.amount) || r.currency_amount != 0.0 {
            return Err("Invalid satoshi amount.");
        }
        Ok(r)
    }
    pub fn convert(&mut self, rate: f64) -> Result<()> {
        let n = (rate * self.currency_amount).round_ties_even();
        if !(1.0..=MAX_SAT as f64).contains(&n) {
            return Err("Fiat amount outside the payable range.");
        }
        self.amount = n as u64;
        Ok(())
    }
}
impl Charge {
    pub fn expires(&self) -> u64 {
        self.created + self.request.time * 60
    }
    pub fn public(&self) -> Result {
        if !self.ready {
            return Err("Charge incomplete.");
        }
        let r = &self.request;
        let date = time::OffsetDateTime::from_unix_timestamp(self.created as i64)
            .map_err(|_| "Invalid charge date.")?;
        let shown = self.paid || (r.fasttrack && self.pending >= r.amount);
        let mut data = json!({"id":self.id,"amount":r.amount,"time":r.time,"name":r.name,"description":r.description,
   "custom_css":r.custom_css,"completelinktext":r.completelinktext,"onchainaddress":nullable(&self.onchainaddress),
   "payment_request":nullable(&self.payment_request),"payment_hash":nullable(&self.payment_hash),
   "timestamp":format!("{}T{:02}:{:02}:{:02}Z",date.date(),date.hour(),date.minute(),date.second()),
   "balance":self.balance,"pending":self.pending,"paid":shown,"fasttrack":r.fasttrack,"zeroconf":r.zeroconf});
        if shown && !r.completelink.is_empty() {
            data["completelink"] = json!(r.completelink);
        }
        Ok(data)
    }
    pub fn merchant(&self) -> Result {
        let mut data = if self.ready {
            self.public()?
        } else {
            json!({"id":self.id,"description":"Incomplete reservation","amount":self.request.amount,"time":self.request.time})
        };
        let r = &self.request;
        data["paid"] = json!(self.paid);
        data["delivery"] = json!(self.delivery);
        data["webhook"] = json!(!r.webhook.is_empty());
        data["ready"] = json!(self.ready);
        data["currency"] = json!(nullable(&r.currency));
        data["currency_amount"] = json!(r.currency_amount);
        data["lnbitswallet"] = json!(nullable(&r.lnbitswallet));
        data["onchainwallet"] = json!(nullable(&r.onchainwallet));
        let mut extra = json!({});
        extra["payment_method"] = json!(nullable(&self.method));
        extra["txids"] = json!(self.txids);
        if !self.delivery.is_empty() {
            extra["webhook_success"] = json!(self.delivery == "delivered");
            extra["webhook_message"] = json!(self.delivery);
        }
        data["extra"] = json!(extra.to_string());
        Ok(data)
    }
    pub fn accepts(&self, event: &Value) -> bool {
        self.ready
            && !self.payment_hash.is_empty()
            && event["extension"] == "checkout"
            && event["status"] == "success"
            && event["pending"] == false
            && event["extra"]["source_id"] == self.id
            && event["walletId"] == self.request.lnbitswallet
            && event["paymentHash"] == self.payment_hash
            && event["amount"] == self.request.amount * 1000
    }
    pub fn credit(&mut self, confirmed: u64, pending: u64, lightning: bool) -> Result<bool> {
        if self.paid {
            return Ok(false);
        }
        if confirmed.checked_add(pending).is_none_or(|n| n > MAX_SAT) {
            return Err("Invalid total received.");
        }
        if lightning && (confirmed != self.request.amount || pending != 0) {
            return Err("Invoice amount mismatch.");
        }
        let balance = if self.request.zeroconf {
            confirmed + pending
        } else {
            confirmed
        };
        if self.balance == balance && self.pending == pending {
            return Ok(false);
        }
        self.pending = pending;
        self.balance = balance;
        self.method = if lightning { "lightning" } else { "onchain" }.into();
        self.paid = balance >= self.request.amount;
        self.revision += 1;
        if !self.request.webhook.is_empty() {
            self.delivery = "queued".into();
        }
        Ok(true)
    }
    pub fn claim(&mut self, confirmed_retry: bool) -> Result<()> {
        if self.revision == 0
            || self.request.webhook.is_empty()
            || !(self.delivery == "queued"
                || confirmed_retry && matches!(self.delivery.as_str(), "unknown" | "failed"))
        {
            return Err("Delivery unavailable. Verify previous delivery before retrying.");
        }
        self.delivery = "unknown".into();
        Ok(())
    }
}
pub fn sum_outputs(address: &str, txs: &Value) -> Result<(u64, u64, Vec<String>)> {
    let mut ids = BTreeSet::new();
    let mut sums = [0u64; 2];
    for tx in txs.as_array().ok_or("Invalid transaction history.")? {
        let id = tx["txid"]
            .as_str()
            .filter(|x| x.len() == 64 && x.bytes().all(|c| c.is_ascii_hexdigit()))
            .ok_or("Invalid txid.")?
            .to_ascii_lowercase();
        if !ids.insert(id) {
            return Err("Duplicate transaction.");
        }
        let i = usize::from(
            !tx["status"]["confirmed"]
                .as_bool()
                .ok_or("Missing confirmation status.")?,
        );
        for out in tx["vout"]
            .as_array()
            .ok_or("Missing outputs.")?
            .iter()
            .filter(|x| x["scriptpubkey_address"] == address)
        {
            sums[i] = sums[i]
                .checked_add(out["value"].as_u64().ok_or("Invalid output.")?)
                .filter(|s| *s <= MAX_SAT)
                .ok_or("Invalid amount.")?;
        }
    }
    Ok((sums[0], sums[1], ids.into_iter().collect()))
}
pub fn https(dest: &str) -> Result<Url> {
    let url = Url::parse(dest).map_err(|_| "Invalid URL.")?;
    if dest.len() > 2048
        || dest.contains(['\\', '\r', '\n'])
        || !dest.starts_with("https://")
        || url.fragment().is_some()
        || !url.username().is_empty()
        || url.password().is_some()
        || !matches!(url.host(),Some(Host::Domain(d)) if d.contains('.') && !d.trim_end_matches('.').ends_with(".local") && !d.trim_end_matches('.').ends_with(".localhost"))
    {
        return Err("Use a public HTTPS URL without credentials or fragments.");
    }
    Ok(url)
}
pub fn theme_css(css: &str) -> Result<()> {
    let lower = css.to_lowercase();
    if css.trim().is_empty()
        || css.len() > 16384
        || [
            "<",
            ">",
            "\\",
            "@",
            "url",
            "image",
            "/*",
            "expression",
            "javascript",
            "behavior",
            "binding",
        ]
        .iter()
        .any(|x| lower.contains(x))
    {
        return Err("Use local CSS rules without imports, URLs or active content.");
    }
    Ok(())
}
fn nullable(s: &str) -> Option<&str> {
    (!s.is_empty()).then_some(s)
}
