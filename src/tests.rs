use crate::charge::*;
use serde_json::json;

fn fixture() -> Charge {
    let request=Request::validate(json!({"amount":100,"time":15,"description":"Tea","webhook":"https://shop.example/callback/secret","lnbitswallet":"w","completelink":"https://shop.example/thanks"})).unwrap();
    Charge {
        request,
        id: "a".into(),
        ready: true,
        payment_hash: "h".into(),
        token: "private".into(),
        ..Default::default()
    }
}
#[test]
fn rejects_incomplete_and_malformed_charges() {
    let base = json!({"description":"Test","amount":1,"time":5,"onchainwallet":"core:a"});
    assert!(Request::validate(base.clone()).is_ok());
    for (k, v) in [
        ("time", json!(0)),
        ("amount", json!(0)),
        ("amount", json!(2100000000000001u64)),
        ("onchainwallet", json!("../x")),
        ("onchainwallet", json!(null)),
        ("description", json!("  ")),
        ("extra", json!("1")),
    ] {
        let mut data = base.clone();
        data[k] = v;
        assert!(Request::validate(data).is_err());
    }
}
#[test]
fn lightning_duration_respects_signed_expiry_limits() {
    for minutes in [1, 15, 10_080, 10_081] {
        let mut v = json!({"amount":1,"description":"Tea","time":minutes,"onchainwallet":"core:a"});
        assert!(Request::validate(v.clone()).is_ok());
        v["lnbitswallet"] = json!("w");
        assert_eq!(Request::validate(v).is_ok(), minutes <= 10_080);
    }
}
#[test]
fn fiat_rounds_even_and_rejects_dust() {
    let mut req=Request::validate(json!({"description":"Tea","currency":"eur","currency_amount":"1.25","time":"5","lnbitswallet":"w"})).unwrap();
    assert_eq!(req.currency, "EUR");
    req.convert(2.0).unwrap();
    assert_eq!(req.amount, 2);
    req.convert(6.0).unwrap();
    assert_eq!(req.amount, 8);
    for rate in [-1.0, 0.0, 0.1, f64::INFINITY, f64::NAN] {
        assert!(req.convert(rate).is_err())
    }
}
#[test]
fn event_must_match_owner_scope_direction_and_msat() {
    let c = fixture();
    let event = json!({"walletId":"w","paymentHash":"h","status":"success","amount":100000,"extension":"checkout","pending":false,"extra":{"source_id":"a"}});
    assert!(c.accepts(&event));
    for (k, v) in [
        ("walletId", json!("b")),
        ("paymentHash", json!("p")),
        ("amount", json!(-100000)),
        ("amount", json!(100)),
        ("pending", json!(true)),
        ("status", json!("failed")),
        ("extension", json!("other")),
        ("extra", json!({"source_id":"b"})),
    ] {
        let mut e = event.clone();
        e[k] = v;
        assert!(!c.accepts(&e));
    }
}
#[test]
fn fasttrack_never_settles_and_reorg_can_revoke_it() {
    let mut c = fixture();
    c.request.fasttrack = true;
    c.credit(0, 100, false).unwrap();
    let p = c.public().unwrap();
    assert_eq!(p["paid"], true);
    assert!(p["completelink"].is_string());
    assert!(!c.paid);
    c.credit(0, 0, false).unwrap();
    assert!(c.public().unwrap()["completelink"].is_null());
    c.credit(20, 80, false).unwrap();
    assert!(!c.paid);
    c.request.zeroconf = true;
    c.credit(20, 80, false).unwrap();
    assert!(c.paid);
    assert_eq!(c.pending, 80);
}
#[test]
fn public_projection_never_includes_private_fields() {
    let c = fixture();
    let view = c.public().unwrap();
    assert_eq!(view["timestamp"], "1970-01-01T00:00:00Z");
    for field in [
        "token",
        "webhook",
        "extra",
        "lnbitswallet",
        "onchainwallet",
        "completelink",
        "delivery",
        "network",
    ] {
        assert!(view.get(field).is_none());
    }
    assert!(!c.merchant().unwrap().to_string().contains("secret"));
}
#[test]
fn delivery_recovery_requires_positive_confirmation() {
    let mut c = fixture();
    assert!(c.claim(true).is_err());
    assert!(c.credit(99, 0, true).is_err());
    assert!(c.credit(100, 0, true).unwrap());
    c.claim(false).unwrap();
    let mut restored: Charge = serde_json::from_str(&serde_json::to_string(&c).unwrap()).unwrap();
    assert!(!restored.credit(100, 0, true).unwrap());
    assert!(!restored.credit(500, 0, false).unwrap());
    assert!(restored.claim(false).is_err());
    restored.claim(true).unwrap();
    assert_eq!(restored.revision, 1);
    restored.delivery = "delivered".into();
    assert!(restored.claim(true).is_err());
}
#[test]
fn counts_only_matching_vouts_and_rejects_duplicates() {
    let a = json!({"txid":"a".repeat(64),"status":{"confirmed":true},"vout":[{"scriptpubkey_address":"x","value":2},{"scriptpubkey_address":"x","value":3},{"scriptpubkey_address":"y","value":9}]});
    let b = json!({"txid":"b".repeat(64),"status":{"confirmed":false},"vout":[{"scriptpubkey_address":"x","value":7}]});
    assert_eq!(
        sum_outputs("x", &json!([a, b])).unwrap(),
        (5, 7, vec!["a".repeat(64), "b".repeat(64)])
    );
    assert!(sum_outputs("x", &json!([a, a])).is_err());
    assert!(sum_outputs("x", &json!([{}])).is_err());
}
#[test]
fn rejects_unsafe_destinations_and_external_styles() {
    for url in [
        "http://merchant.example",
        "https://127.0.0.1",
        "https://[::1]",
        "javascript:alert(1)",
        "https://a:b@shop.example/",
        "https://shop.local",
        "https://localhost",
    ] {
        assert!(https(url).is_err());
    }
    for style in [
        "@import 'x'",
        "body{background:URL(x)}",
        r"body{background:\75rl(foo)}",
        "</style>",
        "body{background:image-set('a')}",
    ] {
        assert!(theme_css(style).is_err());
    }
    assert!(theme_css("#custom-css .q-card { color: red }").is_ok());
}
