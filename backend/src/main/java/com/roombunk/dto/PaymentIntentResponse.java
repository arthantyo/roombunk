package com.roombunk.dto;

public record PaymentIntentResponse(
        String clientSecret,
        String idempotencyKey,
        long amount,
        String currency) {
}
