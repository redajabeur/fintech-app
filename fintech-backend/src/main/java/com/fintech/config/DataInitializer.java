package com.fintech.config;

import com.fintech.model.*;
import com.fintech.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;
    private final CardRepository cardRepository;

    @Override
    public void run(String... args) {
        // --- User ---
        User user = new User(null, "Alexandre", "Dupont", "alexandre.dupont@fintech.com",
                "+33 6 12 34 56 78", "AD", "France", "2022");
        user = userRepository.save(user);

        // --- Accounts ---
        Account checking = new Account(null, user.getId(), "FR76 3000 6000 0112 3456 7890 189",
                Account.AccountType.CHECKING, new BigDecimal("12450.75"), "EUR", "BNP Paribas",
                "FR76 3000 6000 0112 3456 7890 189", true);

        Account savings = new Account(null, user.getId(), "FR76 3000 6000 0198 7654 3210 456",
                Account.AccountType.SAVINGS, new BigDecimal("34820.00"), "EUR", "BNP Paribas",
                "FR76 3000 6000 0198 7654 3210 456", true);

        Account investment = new Account(null, user.getId(), "FR76 3000 6000 0155 5555 5555 789",
                Account.AccountType.INVESTMENT, new BigDecimal("87300.50"), "EUR", "BNP Paribas",
                "FR76 3000 6000 0155 5555 5555 789", true);

        checking = accountRepository.save(checking);
        savings = accountRepository.save(savings);
        investment = accountRepository.save(investment);

        // --- Transactions ---
        transactionRepository.save(new Transaction(null, checking.getId(), Transaction.TransactionType.CREDIT,
                new BigDecimal("3500.00"), "Salaire Novembre", "Revenus", "Employeur SARL",
                LocalDateTime.now().minusDays(1), Transaction.TransactionStatus.COMPLETED, "SAL-2024-11"));

        transactionRepository.save(new Transaction(null, checking.getId(), Transaction.TransactionType.DEBIT,
                new BigDecimal("89.99"), "Abonnement Netflix", "Loisirs", "Netflix",
                LocalDateTime.now().minusDays(2), Transaction.TransactionStatus.COMPLETED, "TRX-001"));

        transactionRepository.save(new Transaction(null, checking.getId(), Transaction.TransactionType.DEBIT,
                new BigDecimal("245.60"), "Courses Carrefour", "Alimentation", "Carrefour",
                LocalDateTime.now().minusDays(3), Transaction.TransactionStatus.COMPLETED, "TRX-002"));

        transactionRepository.save(new Transaction(null, checking.getId(), Transaction.TransactionType.DEBIT,
                new BigDecimal("1200.00"), "Loyer Décembre", "Logement", "Agence Immobilière",
                LocalDateTime.now().minusDays(4), Transaction.TransactionStatus.COMPLETED, "TRX-003"));

        transactionRepository.save(new Transaction(null, checking.getId(), Transaction.TransactionType.DEBIT,
                new BigDecimal("55.00"), "Essence Total", "Transport", "Total",
                LocalDateTime.now().minusDays(5), Transaction.TransactionStatus.COMPLETED, "TRX-004"));

        transactionRepository.save(new Transaction(null, checking.getId(), Transaction.TransactionType.CREDIT,
                new BigDecimal("500.00"), "Remboursement ami", "Transfert", "Jean Martin",
                LocalDateTime.now().minusDays(6), Transaction.TransactionStatus.COMPLETED, "TRX-005"));

        transactionRepository.save(new Transaction(null, checking.getId(), Transaction.TransactionType.DEBIT,
                new BigDecimal("320.00"), "Facture EDF", "Factures", "EDF",
                LocalDateTime.now().minusDays(7), Transaction.TransactionStatus.COMPLETED, "TRX-006"));

        transactionRepository.save(new Transaction(null, checking.getId(), Transaction.TransactionType.DEBIT,
                new BigDecimal("78.50"), "Restaurant Le Bistro", "Restauration", "Le Bistro",
                LocalDateTime.now().minusDays(8), Transaction.TransactionStatus.COMPLETED, "TRX-007"));

        transactionRepository.save(new Transaction(null, checking.getId(), Transaction.TransactionType.DEBIT,
                new BigDecimal("199.00"), "Pharmacie", "Santé", "Pharmacie Centrale",
                LocalDateTime.now().minusDays(9), Transaction.TransactionStatus.COMPLETED, "TRX-008"));

        transactionRepository.save(new Transaction(null, savings.getId(), Transaction.TransactionType.CREDIT,
                new BigDecimal("1000.00"), "Virement épargne", "Épargne", "Compte Courant",
                LocalDateTime.now().minusDays(10), Transaction.TransactionStatus.COMPLETED, "TRX-009"));

        transactionRepository.save(new Transaction(null, checking.getId(), Transaction.TransactionType.DEBIT,
                new BigDecimal("450.00"), "Billet d'avion Paris-NYC", "Voyage", "Air France",
                LocalDateTime.now().minusDays(11), Transaction.TransactionStatus.PENDING, "TRX-010"));

        transactionRepository.save(new Transaction(null, checking.getId(), Transaction.TransactionType.DEBIT,
                new BigDecimal("35.00"), "Spotify Premium", "Loisirs", "Spotify",
                LocalDateTime.now().minusDays(12), Transaction.TransactionStatus.COMPLETED, "TRX-011"));

        // --- Cards ---
        cardRepository.save(new Card(null, user.getId(), checking.getId(), "**** **** **** 4521",
                "Alexandre Dupont", "12/27", "***", Card.CardType.VISA, Card.CardStatus.ACTIVE,
                true, true, 5000.0));

        cardRepository.save(new Card(null, user.getId(), savings.getId(), "**** **** **** 8834",
                "Alexandre Dupont", "09/26", "***", Card.CardType.MASTERCARD, Card.CardStatus.ACTIVE,
                true, false, 3000.0));

        cardRepository.save(new Card(null, user.getId(), investment.getId(), "**** **** **** 2267",
                "Alexandre Dupont", "03/25", "***", Card.CardType.VISA, Card.CardStatus.FROZEN,
                false, false, 10000.0));

        System.out.println("✅ FinTech mock data initialized successfully!");
    }
}
