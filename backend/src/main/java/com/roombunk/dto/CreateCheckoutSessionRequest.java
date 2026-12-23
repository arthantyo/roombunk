package com.roombunk.dto;

import java.time.LocalDate;

public record CreateCheckoutSessionRequest(
                                           Long listingId,
                                           LocalDate checkInDate,
                                           LocalDate checkOutDate,
                                           Integer adults,
                                           Integer children,
                                           Integer infants,
                                           Integer pets) {
}