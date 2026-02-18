package com.fintech.service;

import com.fintech.model.Card;
import com.fintech.repository.CardRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CardService {

    private final CardRepository cardRepository;

    public List<Card> getAllCards() {
        return cardRepository.findAll();
    }

    public List<Card> getCardsByUserId(Long userId) {
        return cardRepository.findByUserId(userId);
    }

    public Optional<Card> getCardById(Long id) {
        return cardRepository.findById(id);
    }

    public Optional<Card> toggleFreeze(Long id) {
        return cardRepository.findById(id).map(card -> {
            if (card.getStatus() == Card.CardStatus.ACTIVE) {
                card.setStatus(Card.CardStatus.FROZEN);
            } else if (card.getStatus() == Card.CardStatus.FROZEN) {
                card.setStatus(Card.CardStatus.ACTIVE);
            }
            return cardRepository.save(card);
        });
    }
}
