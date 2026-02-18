package com.fintech.controller;

import com.fintech.model.Transaction;
import com.fintech.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final TransactionService transactionService;

    @GetMapping("/spending")
    public Map<String, Object> getSpendingByCategory() {
        List<Transaction> debits = transactionService.getAllTransactions().stream()
                .filter(t -> t.getType() == Transaction.TransactionType.DEBIT)
                .collect(Collectors.toList());

        Map<String, Double> byCategory = new LinkedHashMap<>();
        for (Transaction t : debits) {
            String cat = t.getCategory() != null ? t.getCategory() : "Other";
            byCategory.merge(cat, t.getAmount().doubleValue(), Double::sum);
        }

        // Monthly spending (last 6 months labels)
        String[] months = { "Sep", "Oct", "Nov", "Dec", "Jan", "Feb" };
        double[] monthlyTotals = { 3200, 4100, 2900, 5200, 3800, 4600 };

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("categories", byCategory.keySet());
        result.put("amounts", byCategory.values());
        result.put("months", months);
        result.put("monthlyTotals", monthlyTotals);
        result.put("totalSpent", byCategory.values().stream().mapToDouble(Double::doubleValue).sum());

        return result;
    }
}
