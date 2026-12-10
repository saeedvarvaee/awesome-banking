"""Synthetic credit portfolio early-warning exercise. Standard library only."""
from csv import DictWriter
from decimal import Decimal, InvalidOperation
from pathlib import Path

PORTFOLIO = [
    {"loan_id": "SYN-001", "sector": "manufacturing", "pd": "0.025", "lgd": "0.42", "ead": "500000"},
    {"loan_id": "SYN-002", "sector": "retail", "pd": "0.061", "lgd": "0.55", "ead": "180000"},
    {"loan_id": "SYN-003", "sector": "technology", "pd": "0.012", "lgd": "0.35", "ead": "920000"},
]

def expected_loss(pd: str, lgd: str, ead: str) -> Decimal:
    probability = Decimal(pd)
    severity = Decimal(lgd)
    exposure = Decimal(ead)
    if not (Decimal("0") <= probability <= Decimal("1")):
        raise ValueError("PD must be between zero and one")
    if not (Decimal("0") <= severity <= Decimal("1")):
        raise ValueError("LGD must be between zero and one")
    if exposure < 0:
        raise ValueError("EAD cannot be negative")
    return probability * severity * exposure

def main() -> None:
    output = Path("portfolio-risk-report.csv")
    rows = []
    for loan in PORTFOLIO:
        loss = expected_loss(loan["pd"], loan["lgd"], loan["ead"])
        rows.append({**loan, "expected_loss": str(loss.quantize(Decimal("0.01")))})
    with output.open("w", newline="", encoding="utf-8") as handle:
        writer = DictWriter(handle, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)
    total = sum((Decimal(row["expected_loss"]) for row in rows), Decimal("0"))
    print(f"Analysed {len(rows)} synthetic loans; expected loss = {total:.2f}")
    print(f"Wrote {output.resolve()}")

if __name__ == "__main__":
    main()
