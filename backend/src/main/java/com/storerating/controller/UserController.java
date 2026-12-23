package com.storerating.controller;

import com.storerating.dto.RatingRequest;
import com.storerating.dto.RatingResponseDto;
import com.storerating.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/stores/{storeId}/ratings")
    public ResponseEntity<RatingResponseDto> submitRating(
            @PathVariable Long storeId,
            @Valid @RequestBody RatingRequest request,
            Authentication authentication) {

        RatingResponseDto response = userService.submitOrUpdateRating(
                authentication.getName(), storeId, request
        );
        return ResponseEntity.ok(response);
    }

    @PutMapping("/stores/{storeId}/ratings")
    public ResponseEntity<RatingResponseDto> updateRating(
            @PathVariable Long storeId,
            @Valid @RequestBody RatingRequest request,
            Authentication authentication) {

        RatingResponseDto response = userService.submitOrUpdateRating(
                authentication.getName(), storeId, request
        );
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/stores/{storeId}/ratings")
    public ResponseEntity<Map<String, String>> deleteRating(
            @PathVariable Long storeId,
            Authentication authentication) {

        userService.deleteMyRating(authentication.getName(), storeId);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Rating removed successfully.");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/ratings")
    public ResponseEntity<List<RatingResponseDto>> getMyRatings(Authentication authentication) {
        return ResponseEntity.ok(userService.getMyRatings(authentication.getName()));
    }
}
