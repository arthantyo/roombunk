package com.roombunk.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.roombunk.models.Hotel;

public interface HotelRepository extends JpaRepository<Hotel, Long> {
    
}
