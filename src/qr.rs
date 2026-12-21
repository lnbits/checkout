//! Generate attachments from the charge. Never accept payment text, a filename
//! or image bytes from the visitor.
use crate::{Result, charge::Charge, host, settlement};
use base64::{Engine as _, engine::general_purpose::STANDARD};
use qrcodegen::{QrCode, QrCodeEcc};
use serde_json::{Value, json};

pub fn download(v: Value) -> Result {
    let c = settlement::load(host::key(&v, "charge_id")?, None)?;
    attachment(
        &c,
        host::key(&v, "kind")?,
        host::key(&v, "format")?,
        host::now(),
    )
}

fn payload(c: &Charge, kind: &str, now: u64) -> Result<String> {
    if !c.ready
        || c.paid
        || now >= c.expires()
        || (c.request.fasttrack && c.pending >= c.request.amount)
    {
        return Err("Charge no longer payable.");
    }
    let invoice = c.payment_request.to_ascii_uppercase();
    let address = &c.onchainaddress;
    match kind {
        "ln" if !invoice.is_empty() => Ok(format!("LIGHTNING:{invoice}")),
        "btc" if !address.is_empty() => Ok(address.clone()),
        "uqr" if !address.is_empty() => {
            let lower = address.to_ascii_lowercase();
            let address = if ["bc1", "tb1", "bcrt1"]
                .iter()
                .any(|prefix| lower.starts_with(prefix))
            {
                address.to_ascii_uppercase()
            } else {
                address.clone()
            };
            let sats = c.request.amount;
            let mut uri = format!(
                "bitcoin:{address}?amount={}.{:08}",
                sats / 100_000_000,
                sats % 100_000_000
            );
            if !invoice.is_empty() {
                uri.push_str("&lightning=");
                uri.push_str(&invoice);
            }
            Ok(uri)
        }
        _ => Err("Payment method unavailable."),
    }
}

fn attachment(c: &Charge, kind: &str, format: &str, now: u64) -> Result {
    let (content_type, encoding) = match format {
        "png" => ("image/png", "base64"),
        "pdf" => ("application/pdf", "png-base64"),
        _ => return Err("Unknown QR format."),
    };
    let text = payload(c, kind, now)?;
    let qr = QrCode::encode_text(&text, QrCodeEcc::Medium).map_err(|_| "Payment code too long.")?;
    // One bit per pixel, four pixels per module and four white border modules.
    let width = (qr.size() as usize + 8) * 4;
    let stride = width.div_ceil(8);
    let mut image = vec![255; stride * width];
    for y in 0..qr.size() {
        for x in 0..qr.size() {
            if qr.get_module(x, y) {
                let col = (x as usize + 4) * 4;
                let row = (y as usize + 4) * 4;
                for line in row..row + 4 {
                    image[line * stride + col / 8] &= !(0xf0 >> (col % 8));
                }
            }
        }
    }
    let mut bytes = vec![];
    let mut encoder = png::Encoder::new(&mut bytes, width as u32, width as u32);
    encoder.set_color(png::ColorType::Grayscale);
    encoder.set_depth(png::BitDepth::One);
    encoder.set_compression(png::Compression::Fast);
    encoder
        .write_header()
        .and_then(|mut w| {
            w.write_image_data(&image)?;
            w.finish()
        })
        .map_err(|_| "Could not render payment code.")?;
    Ok(json!({
        "status":200,
        "download":{"filename":format!("checkout-{kind}.{format}"),"content_type":content_type,"encoding":encoding},
        "body":STANDARD.encode(bytes)
    }))
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn only_active_payment_methods_and_public_values() {
        let mut charge = Charge {
            ready: true,
            created: 100,
            payment_request: "lnbc1abc".into(),
            ..Default::default()
        };
        charge.request.amount = 123456789;
        charge.request.time = 1;
        assert_eq!(payload(&charge, "ln", 159).unwrap(), "LIGHTNING:LNBC1ABC");
        assert!(payload(&charge, "btc", 159).is_err());
        assert!(payload(&charge, "ln", 160).is_err());
        charge.onchainaddress = "bc1qExample".into();
        assert_eq!(
            payload(&charge, "uqr", 105).unwrap(),
            "bitcoin:BC1QEXAMPLE?amount=1.23456789&lightning=LNBC1ABC"
        );
        charge.payment_request.clear();
        charge.onchainaddress = "1CaseSensitive".into();
        assert_eq!(
            payload(&charge, "uqr", 105).unwrap(),
            "bitcoin:1CaseSensitive?amount=1.23456789"
        );
        assert!(payload(&charge, "ln", 105).is_err());
        for kind in ["btc", "uqr"] {
            for format in ["png", "pdf"] {
                let out = attachment(&charge, kind, format, 105).unwrap();
                assert_eq!(
                    out["download"]["filename"],
                    format!("checkout-{kind}.{format}")
                );
                let data = STANDARD.decode(out["body"].as_str().unwrap()).unwrap();
                let mut reader = png::Decoder::new(data.as_slice()).read_info().unwrap();
                let mut raw = vec![0; reader.output_buffer_size()];
                let info = reader.next_frame(&mut raw).unwrap();
                assert_eq!(info.width, info.height);
                assert!(raw.contains(&0));
            }
        }
        assert!(attachment(&charge, "../btc", "png", 105).is_err());
        assert!(attachment(&charge, "btc", "svg", 105).is_err());
        charge.request.fasttrack = true;
        charge.pending = charge.request.amount;
        assert!(payload(&charge, "btc", 105).is_err());
        charge.pending = 0;
        charge.paid = true;
        assert!(payload(&charge, "btc", 105).is_err());
        charge.paid = false;
        charge.ready = false;
        assert!(payload(&charge, "btc", 105).is_err());
    }
}
