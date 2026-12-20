package main

import (
	"encoding/csv"
	"fmt"
	"os"
	"sort"
)

type Payment struct {
	Reference string
	Currency  string
	Amount    int64 // minor units: cents
}

func main() {
	ledger := []Payment{{"SYN-001", "EUR", 12550}, {"SYN-002", "USD", 24000}, {"SYN-003", "EUR", 8000}}
	statement := []Payment{{"SYN-001", "EUR", 12550}, {"SYN-002", "USD", 23900}, {"SYN-004", "GBP", 5500}}
	bank := make(map[string]Payment, len(statement))
	for _, payment := range statement { bank[payment.Reference] = payment }
	seen := make(map[string]bool)
	rows := [][]string{{"reference", "exception", "ledger_currency", "bank_currency", "ledger_minor_units", "bank_minor_units"}}
	for _, item := range ledger {
		seen[item.Reference] = true
		other, exists := bank[item.Reference]
		if !exists { rows = append(rows, []string{item.Reference, "missing-from-bank", item.Currency, "", fmt.Sprint(item.Amount), ""}); continue }
		if item.Currency != other.Currency || item.Amount != other.Amount {
			rows = append(rows, []string{item.Reference, "amount-or-currency-mismatch", item.Currency, other.Currency, fmt.Sprint(item.Amount), fmt.Sprint(other.Amount)})
		}
	}
	for _, item := range statement { if !seen[item.Reference] { rows = append(rows, []string{item.Reference, "missing-from-ledger", "", item.Currency, "", fmt.Sprint(item.Amount)}) } }
	if len(rows) == 1 { rows = append(rows, []string{"", "no-exceptions", "", "", "", ""}) }
	sort.Slice(rows[1:], func(i, j int) bool { return rows[i+1][0] < rows[j+1][0] })
	file, err := os.Create("reconciliation-exceptions.csv")
	if err != nil { panic(err) }
	writer := csv.NewWriter(file)
	if err := writer.WriteAll(rows); err != nil { panic(err) }
	if err := file.Close(); err != nil { panic(err) }
	fmt.Printf("Compared %d ledger items with %d statement items; %d exception row(s).\n", len(ledger), len(statement), len(rows)-1)
	fmt.Println("Wrote reconciliation-exceptions.csv using synthetic payments.")
}
