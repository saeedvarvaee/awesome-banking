import { writeFile } from 'node:fs/promises';

const payments = [
  { id: 'SYN-PAY-001', status: 'settled', currency: 'EUR', amount: 125.5, settlementDate: '2026-01-03' },
  { id: 'SYN-PAY-002', status: 'pending', currency: 'USD', amount: 240, settlementDate: '2026-01-03' },
  { id: 'SYN-PAY-003', status: 'settled', currency: 'EUR', amount: 80, settlementDate: '2026-01-04' },
  { id: 'SYN-PAY-004', status: 'rejected', currency: 'GBP', amount: 55, settlementDate: '2026-01-04' },
];

const groups = new Map();
for (const payment of payments) {
  const key = [payment.status, payment.currency, payment.settlementDate].join('|');
  const current = groups.get(key) ?? { status: payment.status, currency: payment.currency, settlementDate: payment.settlementDate, count: 0, amount: 0 };
  current.count += 1;
  current.amount += payment.amount;
  groups.set(key, current);
}

const rows = [...groups.values()].sort((a, b) => a.settlementDate.localeCompare(b.settlementDate));
const columns = ['status', 'currency', 'settlementDate', 'count', 'amount'];
const csv = [columns.join(','), ...rows.map(row => columns.map(column => String(row[column])).join(','))].join('\n') + '\n';
await writeFile('payments-operations-dashboard.csv', csv, 'utf8');
console.table(rows);
console.log('Wrote payments-operations-dashboard.csv using synthetic payment records.');
