import java.math.BigDecimal;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

public class PaymentLedger {
    record Posting(String id, String reference, String account, BigDecimal debit, BigDecimal credit) {}

    static void validate(List<Posting> postings) {
        Set<String> ids = new HashSet<>();
        BigDecimal debits = BigDecimal.ZERO;
        BigDecimal credits = BigDecimal.ZERO;
        for (Posting posting : postings) {
            if (!ids.add(posting.id())) throw new IllegalArgumentException("Duplicate posting id: " + posting.id());
            if (posting.debit().signum() < 0 || posting.credit().signum() < 0)
                throw new IllegalArgumentException("Negative ledger amount");
            if (posting.debit().signum() > 0 && posting.credit().signum() > 0)
                throw new IllegalArgumentException("A posting cannot be both debit and credit");
            debits = debits.add(posting.debit());
            credits = credits.add(posting.credit());
        }
        if (debits.compareTo(credits) != 0)
            throw new IllegalStateException("Ledger is not balanced: debit=" + debits + ", credit=" + credits);
        System.out.println("PASS: " + postings.size() + " postings; debit=" + debits + "; credit=" + credits);
        System.out.println("Synthetic ledger is balanced. No production account data was used.");
    }

    public static void main(String[] args) {
        List<Posting> sample = List.of(
            new Posting("P-001", "PAY-001", "customer-deposit", new BigDecimal("125.00"), BigDecimal.ZERO),
            new Posting("P-002", "PAY-001", "settlement-clearing", BigDecimal.ZERO, new BigDecimal("125.00")),
            new Posting("P-003", "PAY-002", "customer-deposit", new BigDecimal("80.00"), BigDecimal.ZERO),
            new Posting("P-004", "PAY-002", "settlement-clearing", BigDecimal.ZERO, new BigDecimal("80.00"))
        );
        validate(sample);
    }
}
