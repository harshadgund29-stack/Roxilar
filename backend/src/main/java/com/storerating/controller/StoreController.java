package com.storerating.controller;

import com.storerating.dto.RatingResponseDto;
import com.storerating.dto.StoreResponseDto;
import com.storerating.service.StoreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stores")
public class StoreController {

    @Autowired
    private StoreService storeService;

    @GetMapping
    public ResponseEntity<List<StoreResponseDto>> getAllStores(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String address,
            @RequestParam(required = false) String email,
            Authentication authentication) {

        String currentUserEmail = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(storeService.getAllStores(search, address, email, currentUserEmail));
    }

    @GetMapping("/{id}")
    public ResponseEntity<StoreResponseDto> getStoreById(
            @PathVariable Long id,
            Authentication authentication) {

        String currentUserEmail = authentication != null ? authentication.getName() : null;
        return ResponseEntity.ok(storeService.getStoreById(id, currentUserEmail));
    }

    @GetMapping("/{id}/ratings")
    public ResponseEntity<List<RatingResponseDto>> getRatingsForStore(@PathVariable Long id) {
        return ResponseEntity.ok(storeService.getRatingsForStore(id));
    }
}
