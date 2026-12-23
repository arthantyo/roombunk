package com.roombunk.repositories;

import java.time.LocalDate;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import jakarta.persistence.LockModeType;
import com.roombunk.models.Listing;

public interface ListingRepository extends JpaRepository<Listing, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT l FROM Listing l WHERE l.id = :listingId")
    Listing findListingByIdForUpdate(@Param("listingId") Long listingId);

    @Query("""
            SELECT l FROM Listing l
            WHERE (:destinationPattern IS NULL
                OR LOWER(l.title) LIKE :destinationPattern
                OR LOWER(l.city) LIKE :destinationPattern
                OR LOWER(l.country) LIKE :destinationPattern)

            AND (:guests IS NULL OR l.maxGuests >= :guests)

            AND (:rooms IS NULL OR l.bedrooms >= :rooms)

            AND (:pets IS NULL OR :pets = false OR l.petFriendly = true)

            AND (
                :filterByDates = false
                OR NOT EXISTS (
                    SELECT r.id
                    FROM Reservation r
                    WHERE r.listing = l
                    AND r.status NOT IN (
                        com.roombunk.models.enums.ReservationStatus.CANCELLED,
                        com.roombunk.models.enums.ReservationStatus.FINISHED
                    )
                    AND r.checkInDate < :checkOut
                    AND r.checkOutDate > :checkIn
                )
            )
            """)
    Page<Listing> search(
                         @Param("destinationPattern") String destinationPattern, @Param("checkIn") LocalDate checkIn, @Param("checkOut") LocalDate checkOut, @Param("filterByDates") boolean filterByDates, @Param("guests") Integer guests, @Param("rooms") Integer rooms, @Param("pets") Boolean pets, Pageable pageable
    );
}