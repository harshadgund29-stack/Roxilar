package com.storerating.repository;

import com.storerating.entity.Rating;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RatingRepository extends JpaRepository<Rating, Long> {

    Optional<Rating> findByUserIdAndStoreId(Long userId, Long storeId);

    List<Rating> findByStoreId(Long storeId);

    List<Rating> findByUserId(Long userId);

    long countByStoreId(Long storeId);
}
