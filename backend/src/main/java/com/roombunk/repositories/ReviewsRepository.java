package com.roombunk.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.roombunk.models.Reviews;

public interface ReviewsRepository extends JpaRepository<Reviews, Long> {
    List<Reviews> findByListingId(Long listingId);
}
