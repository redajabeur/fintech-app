package com.fintech.controller;

import com.fintech.dto.TransferRequest;
import com.fintech.model.Account;
import com.fintech.model.Transaction;
import com.fintech.service.AccountService;
import com.fintech.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/transfers")
@RequiredArgsConstructor
public class TransferController {

    private final AccountService accountService;
    private final TransactionService transactionService;

    @PostMapping
    public ResponseEntity<?> transfer(@RequestBody TransferRequest request) {
        Account from = accountService.getAccountById(request.getFromAccountId()).orElse(null);
        Account to = accountService.getAccountById(request.getToAccountId()).orElse(null);

        if (from == null || to == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid account(s)"));
        }

        if (from.getBalance().compareTo(request.getAmount()) < 0) {
            return ResponseEntity.badRequest().body(Map.of("error", "Insufficient funds"));
        }

        from.setBalance(from.getBalance().subtract(request.getAmount()));
        to.setBalance(to.getBalance().add(request.getAmount()));
        accountService.saveAccount(from);
        accountService.saveAccount(to);

        String ref = "TRF-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        Transaction debit = new Transaction(null, from.getId(), Transaction.TransactionType.DEBIT,
                request.getAmount(), request.getDescription(), "Transfer", to.getAccountNumber(),
                LocalDateTime.now(), Transaction.TransactionStatus.COMPLETED, ref);

        Transaction credit = new Transaction(null, to.getId(), Transaction.TransactionType.CREDIT,
                request.getAmount(), request.getDescription(), "Transfer", from.getAccountNumber(),
                LocalDateTime.now(), Transaction.TransactionStatus.COMPLETED, ref);

        transactionService.saveTransaction(debit);
        transactionService.saveTransaction(credit);

        return ResponseEntity.ok(Map.of("message", "Transfer successful", "reference", ref));
    }
}
