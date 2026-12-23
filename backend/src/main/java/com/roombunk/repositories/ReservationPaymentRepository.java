package com.roombunk.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.roombunk.models.ReservationPayment;

public interface ReservationPaymentRepository extends JpaRepository<ReservationPayment, Long> {
    Optional<ReservationPayment> findByStripePaymentIntentId(String stripePaymentIntentId);

    Optional<ReservationPayment> findByStripeCheckoutSessionId(String stripeCheckoutSessionId);

    Optional<ReservationPayment> findByReservationId(Long reservationId);
}
