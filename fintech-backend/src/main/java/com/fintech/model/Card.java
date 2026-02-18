package com.fintech.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "cards")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Card {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private Long accountId;
    private String maskedNumber;
    private String cardHolder;
    private String expiryDate;
    private String cvvHint;

    @Enumerated(EnumType.STRING)
    private CardType type;

    @Enumerated(EnumType.STRING)
    private CardStatus status;

    private boolean contactless;
    private boolean onlinePayments;
    private double spendingLimit;

    public enum CardType {
        VISA, MASTERCARD, AMEX
    }

    public enum CardStatus {
        ACTIVE, FROZEN, EXPIRED, BLOCKED
    }
}
