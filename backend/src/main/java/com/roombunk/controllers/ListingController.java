package com.roombunk.controllers;

import java.time.LocalDate;
import java.util.Locale;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;
import com.roombunk.models.Listing;
import com.roombunk.repositories.ListingRepository;
import com.roombunk.repositories.UserRepository;
import com.roombunk.security.UserPrincipal;
import com.roombunk.services.ListingService;

@RestController
@RequestMapping("/api/v1/listings")
@RequiredArgsConstructor
public class ListingController {
    private final ListingRepository listingRepository;
    private final UserRepository userRepository;
    private final ListingService listingService;

    @GetMapping
    public Page<Listing> getListings(
                                     @RequestParam(required = false) String destination, @RequestParam(required = false) LocalDate checkIn, @RequestParam(required = false) LocalDate checkOut, @RequestParam(required = false) Integer guests, @RequestParam(required = false) Integer rooms, @RequestParam(required = false) Boolean pets, @PageableDefault(size = 12, sort = "id") Pageable pageable
    ) {
        String destinationPattern = destination == null || destination.isBlank() ? null : "%" + destination.trim().toLowerCase(Locale.ROOT) + "%";
        boolean filterByDates = checkIn != null && checkOut != null;
        return listingRepository.search(
                destinationPattern, checkIn, checkOut, filterByDates, guests, rooms, pets, pageable
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Listing> getListing(@PathVariable Long id) {
        return listingRepository.findById(id).map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Listing> createListing(@RequestBody Listing listing, @AuthenticationPrincipal UserPrincipal principal) {
        if (principal != null) {
            userRepository.findById(principal.userId()).ifPresent(listing::setHost);
        }
        if (listing.getHost() == null) {
            userRepository.findAll().stream().findFirst().ifPresent(listing::setHost);
        }
        return ResponseEntity.ok(listingRepository.save(listing));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Listing> updateListing(
                                                 @PathVariable Long id, @RequestBody Listing updates, @AuthenticationPrincipal UserPrincipal principal
    ) {
        return listingRepository.findById(id).map(listing -> {
            listing.setTitle(updates.getTitle());
            listing.setDescription(updates.getDescription());
            listing.setBasePrice(updates.getBasePrice());
            listing.setCheckInTime(updates.getCheckInTime());
            listing.setCheckOutTime(updates.getCheckOutTime());

            listing.setMaxGuests(updates.getMaxGuests());
            listing.setGuests(updates.getGuests());
            listing.setBedrooms(updates.getBedrooms());
            listing.setBeds(updates.getBeds());
            listing.setBathrooms(updates.getBathrooms());

            listing.setAmenities(updates.getAmenities());
            listing.setPropertyType(updates.getPropertyType());

            listing.setAddress(updates.getAddress());
            listing.setCity(updates.getCity());
            listing.setProvince(updates.getProvince());
            listing.setPostalCode(updates.getPostalCode());
            listing.setCountry(updates.getCountry());

            return ResponseEntity.ok(listingRepository.save(listing));
        }).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteListing(@PathVariable Long id) {
        listingService.archiveListing(id);

        return ResponseEntity.noContent().build();
    }

    @ExceptionHandler(IllegalStateException.class)
    public ResponseEntity<String> handleIllegalState(
                                                     IllegalStateException exception
    ) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(exception.getMessage());
    }
}
