use std::collections::HashSet;
use std::fs;

#[derive(Clone)]
struct Entry { id: &'static str, reference: &'static str, currency: &'static str, debit: i64, credit: i64 }

fn main() -> Result<(), String> {
    let entries = vec![
        Entry { id: "L-001", reference: "SYN-001", currency: "EUR", debit: 12_550, credit: 0 },
        Entry { id: "L-002", reference: "SYN-001", currency: "EUR", debit: 0, credit: 12_550 },
        Entry { id: "L-003", reference: "SYN-002", currency: "USD", debit: 24_000, credit: 0 },
        Entry { id: "L-004", reference: "SYN-002", currency: "USD", debit: 0, credit: 24_000 },
    ];
    let mut ids = HashSet::new();
    let mut debit_total: i64 = 0;
    let mut credit_total: i64 = 0;
    let mut currencies = HashSet::new();
    for entry in &entries {
        if !ids.insert(entry.id) { return Err(format!("duplicate entry ID: {}", entry.id)); }
        if entry.debit < 0 || entry.credit < 0 || (entry.debit > 0 && entry.credit > 0) { return Err(format!("invalid posting: {}", entry.id)); }
        debit_total = debit_total.checked_add(entry.debit).ok_or("debit overflow")?;
        credit_total = credit_total.checked_add(entry.credit).ok_or("credit overflow")?;
        currencies.insert(entry.currency);
    }
    if debit_total != credit_total { return Err(format!("unbalanced ledger: debit={debit_total}, credit={credit_total}")); }
    let summary = format!("{{\n  \"entries\": {},\n  \"references\": {},\n  \"currencies\": {},\n  \"debit_minor_units\": {},\n  \"credit_minor_units\": {},\n  \"balanced\": true\n}}\n", entries.len(), entries.iter().map(|e| e.reference).collect::<HashSet<_>>().len(), currencies.len(), debit_total, credit_total);
    fs::write("ledger-validation-summary.json", summary).map_err(|error| error.to_string())?;
    println!("PASS: {} postings; balanced debit and credit totals of {} minor units.", entries.len(), debit_total);
    println!("Wrote ledger-validation-summary.json using synthetic entries.");
    Ok(())
}
