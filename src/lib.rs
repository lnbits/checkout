mod api;
mod charge;
mod host;
mod qr;
mod settlement;

use serde::de::DeserializeOwned;
use serde_json::{Value, json};
wit_bindgen::generate!({ path: "wasm/checkout.wit", world: "checkout", generate_all });
struct Extension;

type Result<T = Value> = std::result::Result<T, &'static str>;

fn parse<T: DeserializeOwned>(data: Value) -> Result<T> {
    serde_json::from_value(data).map_err(|_| "Invalid or missing parameters.")
}

fn run(event: bool, input: String, f: fn(Value) -> Result) -> String {
    match serde_json::from_str::<Value>(&input)
        .map_err(|_| "Invalid JSON.")
        .and_then(f)
    {
        Ok(data) if event => json!({"ok":true,"data":data}),
        Ok(data) => json!({"status":200,"body":data}),
        Err(error) if event => json!({"ok":false,"error":error}),
        Err(error) => json!({"status":400,"body":{"detail":error}}),
    }
    .to_string()
}

macro_rules! routes{
    ($($name:ident),*)=>{impl Guest for Extension{
        fn download_qr(input: String) -> String {
            match serde_json::from_str(&input).map_err(|_| "Invalid JSON.").and_then(qr::download) {
                Ok(data) => data,
                Err(error) => json!({"status":400,"body":{"detail":error}}),
            }.to_string()
        }
        $(fn $name(input:String)->String{ run(matches!(stringify!($name),"record_payment"|"recover"),input,api::$name) })*
    }};
}
routes!(
    enabled,
    rate,
    list_wallets,
    onchain_wallets,
    watch_wallets,
    charges,
    create_charge,
    public_charge,
    charge,
    refresh,
    resend,
    delete_charge,
    public_settings,
    settings,
    save_settings,
    reset_settings,
    themes,
    create_theme,
    update_theme,
    delete_theme,
    record_payment,
    recover
);
export!(Extension);
#[cfg(test)]
mod tests;
