type Currency = 'EUR' | 'GBP' | 'USD';

interface AccountSummary {
  accountId: string;
  currency: Currency;
  availableBalance: number;
  status: 'active' | 'blocked';
}

interface Transaction {
  transactionId: string;
  accountId: string;
  amount: number;
  currency: Currency;
  bookingDate: string;
}

function validateAccount(value: unknown): AccountSummary {
  if (typeof value !== 'object' || value === null) throw new TypeError('Account must be an object');
  const account = value as Record<string, unknown>;
  if (typeof account.accountId !== 'string' || !account.accountId.startsWith('SYN-')) throw new TypeError('Synthetic account ID is required');
  if (!['EUR', 'GBP', 'USD'].includes(String(account.currency))) throw new TypeError('Unsupported currency');
  if (typeof account.availableBalance !== 'number' || !Number.isFinite(account.availableBalance) || account.availableBalance < 0) throw new TypeError('Balance must be finite and non-negative');
  if (account.status !== 'active' && account.status !== 'blocked') throw new TypeError('Invalid account status');
  return account as unknown as AccountSummary;
}

function validateTransaction(transaction: Transaction, account: AccountSummary): void {
  if (transaction.accountId !== account.accountId) throw new Error('Transaction account mismatch');
  if (transaction.currency !== account.currency) throw new Error('Transaction currency mismatch');
  if (!Number.isFinite(transaction.amount) || transaction.amount <= 0) throw new Error('Transaction amount must be positive');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(transaction.bookingDate)) throw new Error('Booking date must use YYYY-MM-DD');
  if (account.status !== 'active') throw new Error('Account is not active');
}

const account = validateAccount({ accountId: 'SYN-ACCOUNT-001', currency: 'EUR', availableBalance: 1250.75, status: 'active' });
const transaction: Transaction = { transactionId: 'SYN-TXN-001', accountId: account.accountId, amount: 125.5, currency: 'EUR', bookingDate: '2026-01-03' };
validateTransaction(transaction, account);
console.log(JSON.stringify({ contractVersion: '1.0', account, transaction, validation: 'passed' }, null, 2));
