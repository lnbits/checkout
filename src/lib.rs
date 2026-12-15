mod api;
mod charge;
mod host;
mod settlement;

use serde::de::DeserializeOwned;
use serde_json::{Value, json};
wit_bindgen::generate!({ path: "wasm/checkout.wit", world: "checkout", generate_all });
struct Extension;

type Result<T = Value> = std::result::Result<T, &'static str>;

fn parse<T: DeserializeOwned>(data: Value) -> Result<T> {
    serde_json::from_value(data).map_err(|_| "Invalid or missing parameters.")
}

fn run(input: String, f: fn(Value) -> Result) -> String {
    match serde_json::from_str::<Value>(&input)
        .map_err(|_| "Invalid JSON.")
        .and_then(f)
    {
        Ok(data) => json!({"ok":true,"data":data}),
        Err(error) => json!({"ok":false,"error":error}),
    }
    .to_string()
}

macro_rules! routes{
    ($($name:ident),*)=>{impl Guest for Extension{
        $(fn $name(input:String)->String{ run(input,api::$name) })*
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
