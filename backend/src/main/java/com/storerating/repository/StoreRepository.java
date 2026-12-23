package com.storerating.repository;

import com.storerating.entity.Store;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StoreRepository extends JpaRepository<Store, Long> {

    boolean existsByEmail(String email);

    List<Store> findByOwnerId(Long ownerId);

    Optional<Store> findFirstByOwnerId(Long ownerId);
}
